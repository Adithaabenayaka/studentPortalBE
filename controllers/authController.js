// backend/controllers/authController.js
const { pool } = require('../config/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { logAction } = require('../utils/auditLogger');

async function login(req, res) {
  const { username, password } = req.body;
  console.log("🔑 Login attempt:", username);

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username=?', [username]);
    if (rows.length === 0) {
      await logAction('login_failed', username, { reason: "User not found" });
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      await logAction('login_failed', username, { reason: "Wrong password" });
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign(
      { id: user.user_id, role: user.role, username: user.username },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '1h' }
    );

    await logAction('login_success', username, { role: user.role });
    res.json({ token });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).send(err.message);
  }
}

async function register(req, res) {
  const { username, password, role } = req.body;
  console.log('🆕 Register attempt:', username);

  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username=?', [username]);
    if (rows.length > 0) {
      await logAction('register_failed', username, { reason: 'User exists' });
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashed, role || 'user']);

    await logAction('register_success', username, { id: result.insertId });

    // Return success message without token; user must login
    res.status(201).json({ message: 'Registration successful. Please log in with your credentials.' });
  } catch (err) {
    console.error('❌ Register error:', err);
    res.status(500).send(err.message);
  }
}

module.exports = { login, register };