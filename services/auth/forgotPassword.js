const nodemailer = require("nodemailer");
const dbConnection = require("../../config");
const { encryptPassword } = require("../../crypto");

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

const createOtpTable = async (db) => {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS password_otps (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      otp VARCHAR(10) NOT NULL,
      expires_at DATETIME NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_email (email)
    )
  `);
};

const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  
  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: email,
    subject: "Your password reset OTP",
    html: `<p>Your OTP is <strong>${otp}</strong>. It expires in 5 minutes.</p>`
  });
};

exports.requestOtp = async (data) => {
  try {
    const { email, env } = data;
    const db = await dbConnection(env);
    await createOtpTable(db);

    const [users] = await db.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return {
        success: false,
        message: "No account found with this email",
        status: 404
      };
    }

    const otp = generateOtp();

    //  BEST: Let MySQL handle time
    await db.execute(
      `INSERT INTO password_otps (email, otp, expires_at)
       VALUES (?, ?, NOW() + INTERVAL 5 MINUTE)
       ON DUPLICATE KEY UPDATE
       otp = VALUES(otp),
       expires_at = VALUES(expires_at)`,
      [email, otp]
    );

    await sendOtpEmail(email, otp);

    return {
      success: true,
      message: "OTP sent successfully"
    };

  } catch (error) {
    return {
      success: false,
      message: error.message || "Failed to send OTP",
      status: 500
    };
  }
};
exports.verifyOtp = async (data) => {
  try {
    const { email, otp, env } = data;
    const db = await dbConnection(env || process.env.DEFAULT_ENV || "DEV");

    const [rows] = await db.execute(
      "SELECT otp, expires_at FROM password_otps WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return {
        success: false,
        message: "OTP not found or expired",
        status: 400
      };
    }

    const record = rows[0];
    const now = new Date();
    const expiresAt = new Date(record.expires_at);

    console.log("NOW:", now);
    console.log("EXPIRES:", expiresAt);
    console.log("DIFF (sec):", (expiresAt - now) / 1000);

    // ❌ expired
    if (now > expiresAt) {
      await db.execute(
        "DELETE FROM password_otps WHERE email = ?",
        [email]
      );

      return {
        success: false,
        message: "OTP expired",
        status: 400
      };
    }

    // ❌ wrong OTP
    if (record.otp !== otp) {
      return {
        success: false,
        message: "Invalid OTP",
        status: 400
      };
    }

    // ✅ SUCCESS → mark verified (DELETE nahi karna abhi)
    await db.execute(
      "UPDATE password_otps SET is_verified = 1 WHERE email = ?",
      [email]
    );

    return {
      success: true,
      message: "OTP verified successfully",
      nextStep: "reset-password"
    };

  } catch (error) {
    return {
      success: false,
      message: error.message || "OTP verification failed",
      status: 500
    };
  }
};

exports.resetPassword = async (data) => {
  try {
    const { email, newPassword, env } = data;
    const db = await dbConnection(env);

    // ✅ Check OTP verified or not
    const [rows] = await db.execute(
      "SELECT is_verified FROM password_otps WHERE email = ?",
      [email]
    );

    if (rows.length === 0 || rows[0].is_verified !== 1) {
      return {
        success: false,
        message: "OTP verification required",
        status: 403
      };
    }

    // ✅ Hash password
    const hashedPassword = await encryptPassword(newPassword);

    const [result] = await db.execute(
      "UPDATE users SET password = ? WHERE email = ?",
      [hashedPassword, email]
    );

    if (result.affectedRows === 0) {
      return {
        success: false,
        message: "User not found",
        status: 404
      };
    }

    // ✅ Cleanup (OTP delete after success)
    await db.execute(
      "DELETE FROM password_otps WHERE email = ?",
      [email]
    );

    return {
      success: true,
      message: "Password updated successfully",
      redirectTo: "/login"
    };

  } catch (error) {
    return {
      success: false,
      message: error.message || "Password reset failed",
      status: 500
    };
  }
};