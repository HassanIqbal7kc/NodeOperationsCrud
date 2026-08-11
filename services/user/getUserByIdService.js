const dbConnection = require("../../config");
const { decryptEmail } = require("../../crypto");

exports.getUserById = async (req) => {
  try {
    const db = await dbConnection(req.user.env);
    const [result] = await db.query(
      "SELECT id, fname, lname, username, email, address, age, is_deleted FROM users WHERE id = ? AND (is_deleted = 0 )",
      [req.user.userId]
    );

    if (result.length === 0) {
      return { error: "User not found", status: 404 };
    }

    const user = result[0];
    user.email = decryptEmail(user.email);
    return user;
  } catch (error) {
    return {
      success: false,
      message: error.message || "Database error"
    };
  }
};
