const dbConnection = require("../../config");
const { comparePassword, encryptPassword } = require("../../crypto");

exports.updatePassword = async (req) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const env = req.user.env; 
    const email = req.user.email; 

    console.log("Fetching user from database...");

    const db = await dbConnection(env);
    const [results] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);

    if (results.length === 0) {
      return { error: "User not found", status: 404 };
    }

    const user = results[0];

  
    const isPasswordValid = await comparePassword(oldPassword, user.password);
    if (!isPasswordValid) {
      return { error: "Old password is incorrect", status: 401 };
    }

    // Hash new password
    const encryptedNewPassword = await encryptPassword(newPassword);

    // Update password in database
    const [result] = await db.execute("UPDATE users SET password = ? WHERE email = ?", [encryptedNewPassword, email]);

    if (result.affectedRows === 0) {
      return { error: "Password update failed", status: 404 };
    }

    return { message: "Password updated successfully!" };

  } catch (error) {
    return {
      success: false,
      message: error.message || "Server error"
    };
  }
};
