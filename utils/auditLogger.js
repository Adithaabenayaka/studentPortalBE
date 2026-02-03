// backend/utils/auditLogger.js
const { pool } = require('../config/db');

async function logAction(action, user, details) {
  try {
    await pool.query(
      'INSERT INTO audit_logs (action, user, details) VALUES (?, ?, ?)',
      [action, user, JSON.stringify(details)]
    );
    console.log(`📝 Audit log saved: ${action} by ${user}`);
  } catch (err) {
    console.error("❌ Audit log error:", err);
  }
}

module.exports = { logAction };