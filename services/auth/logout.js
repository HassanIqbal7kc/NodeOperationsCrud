const dbConnection = require('../../config');

exports.logoutUser = async ({ token, env, exp }) => {

  try {
    const db = await dbConnection(env);
    const expiresAt = exp ? new Date(exp * 1000) : null;

    await db.execute(
      'INSERT INTO blacklisted_tokens (token, expires_at) VALUES (?, ?)',
      [token, expiresAt]
    );

    return {
      success: true,
      message: 'Logout successful'
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || 'Logout failed'
    };
  }
};
