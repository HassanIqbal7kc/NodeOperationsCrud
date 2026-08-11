const dbConnection = require("../../config");

exports.getAllUsers = async (req) => {
  try {
    const env = req.user.env; 
    const db = await dbConnection(env);

    const [users] = await db.execute(
      "SELECT id, fname, lname, username, email, address, age, is_deleted FROM users WHERE is_deleted = 0 "
    );

    if (users.length === 0) {
      return { message: "No users found in the database." };
    }

    return users;

  } catch (error) {
    return {
      success: false,
      message: error.message || "Database error"
    };
  }
};

