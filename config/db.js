const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'sms_user',
  password: process.env.DB_PASSWORD || 'StrongPassword123',
  database: process.env.DB_NAME || 'studentdb'
});

async function connectDB() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connected to MySQL");
    
    // Auto-run schema.sql if tables don't exist
    await runSchemaIfNeeded(connection);
    
    connection.release();
  } catch (err) {
    console.error("❌ DB connection failed:", err);
    process.exit(1);
  }
}

async function runSchemaIfNeeded(connection) {
  try {
    // Check if users table exists
    const [tables] = await connection.query(
      "SELECT COUNT(*) as count FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users'",
      [process.env.DB_NAME || 'studentdb']
    );
    
    if (tables[0].count === 0) {
      console.log("📋 Tables not found. Running schema.sql...");
      const schemaPath = path.join(__dirname, '../schema.sql');
      const schemaSql = fs.readFileSync(schemaPath, 'utf8');
      
      // Split by semicolon and execute each statement
      const statements = schemaSql.split(';').filter(stmt => stmt.trim());
      for (const statement of statements) {
        await connection.query(statement);
      }
      
      console.log("✅ Database schema initialized successfully");
    } else {
      console.log("✅ Tables already exist");
    }
  } catch (err) {
    console.error("❌ Schema initialization error:", err);
  }
}

module.exports = { pool, connectDB };