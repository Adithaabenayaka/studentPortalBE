// backend/routes/auditRoutes.js
const express = require('express');
const { pool } = require('../config/db');
const verifyToken = require('../middleware/verifyToken');
const router = express.Router();

router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM audit_logs ORDER BY timestamp DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;