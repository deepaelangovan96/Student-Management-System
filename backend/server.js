
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { testConnection } = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Student API Routes
app.use("/api/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student Management System API is running!"
  });
});

// Health check
app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "OK"
  });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  await testConnection();
});
