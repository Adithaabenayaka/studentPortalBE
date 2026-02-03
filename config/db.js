const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3307,
  user: process.env.DB_USER || 'sms_user',
  password: process.env.DB_PASSWORD || 'StrongPassword123',
  database: process.env.DB_NAME || 'studentdb'
});

async function connectDB() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connected to MySQL");
    connection.release();
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
}

module.exports = { pool, connectDB };