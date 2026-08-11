const jwt = require("jsonwebtoken");
const dbConnection = require("./config");
const SECRET_KEY = process.env.JWT_SECRET || "interni";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No authorization header" });
  }

  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : authHeader;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    if (!decoded.env) {
      return res.status(403).json({ error: "Environment (env) is missing in token" });
    }

    req.user = decoded;
    req.token = token;
    req.db = await dbConnection(decoded.env);

    const [blacklisted] = await req.db.execute(
      "SELECT 1 FROM blacklisted_tokens WHERE token = ? LIMIT 1",
      [token]
    );

    if (blacklisted.length > 0) {
      return res.status(401).json({
        success: false,
        message: "Token invalidated. Please log in again."
      });
    }

    const [users] = await req.db.execute("SELECT is_deleted FROM users WHERE id = ?", [decoded.userId]);

    if (users.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    if (users[0].is_deleted) {
      return res.status(403).json({ error: "Your account has been deleted. Please sign up again." });
    }

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: err.message || "Invalid token"
    });
  }
};

module.exports = authMiddleware;
