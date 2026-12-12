
const mysql = require("mysql2/promise");
require("dotenv").config();

console.log("Password loaded:", !!process.env.DB_PASSWORD);

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  ssl: {
    rejectUnauthorized: true
  }
});

async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("MySQL Database Connected Successfully!");
    connection.release();
  } catch (error) {
    console.error("MySQL Connection Failed:", error.message);
  }
}

module.exports = { pool, testConnection };
