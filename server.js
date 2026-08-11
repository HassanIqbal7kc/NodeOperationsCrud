const path = require('path');
require("dotenv").config({ path: path.join(__dirname, '.env') });
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const dbConnection = require("./config");

(async () => {
  try {
    const db = await dbConnection();

    // Perform a lightweight verification query so we know credentials actually work
    await db.query('SELECT 1');

    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
})();

const app = express();

app.use(cors());
app.use(express.json({
  strict: true
}));

app.use("/api/auth", authRoutes);  // Auth routes
app.use("/api/users", userRoutes); // User CRUD routes

const basePort = Number(process.env.PORT) || 3000;

const startServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.warn(`Port ${port} is already in use. Trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error("Server startup failed:", error.message);
      process.exit(1);
    }
  });
};

startServer(basePort);
