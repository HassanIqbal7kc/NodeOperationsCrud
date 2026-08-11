
const jwt = require("jsonwebtoken");
const dbConnection = require("../../config");
const { comparePassword } = require("../../crypto");
const SECRET_KEY = process.env.JWT_SECRET || "interni";

exports.loginUser = async (data) => {
  try {
    const { email, password, env } = data;

    const db = await dbConnection(env);

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (users.length === 0) {
      return { error: "Invalid credentials", status: 401 };
    }

    const user = users[0];

    if (user.is_deleted) {
      return { error: "Your account has been deleted. Please sign up again.", status: 403 };
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return { error: "Invalid password credentials ", status: 401 };
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, env },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    return { message: "Login successful", token };

  } catch (error) {
    return {
      success: false,
      message: error.message || "Server error"
    };
  }
};
