// backend/controllers/studentController.js
const { pool } = require('../config/db');
const { logAction } = require('../utils/auditLogger');

// Add Student
async function addStudent(req, res) {
  const { firstName, lastName, address, birthday, degreeProgram } = req.body;
  const user = req.user?.username || 'unknown';
  console.log("📘 Received Add Student request:", req.body);

  try {
    const [result] = await pool.query(
      'INSERT INTO students (first_name, last_name, address, birthday, degree_program) VALUES (?, ?, ?, ?, ?)',
      [firstName, lastName, address, birthday, degreeProgram]
    );
    await logAction('add_student', user, { id: result.insertId, firstName, lastName });
    res.status(201).json({ message: "Student added successfully", id: result.insertId });
  } catch (err) {
    console.error("❌ Insert error:", err);
    res.status(500).send(err.message);
  }
}

// Get All Students
async function getStudents(req, res) {
  const user = req.user?.username || 'unknown';
  console.log("📘 Fetching all students...");
  try {
    const [rows] = await pool.query('SELECT * FROM students');
    await logAction('get_students', user, { count: rows.length });
    res.json(rows);
  } catch (err) {
    console.error("❌ Fetch error:", err);
    res.status(500).send(err.message);
  }
}

// Get Student by ID
async function getStudentById(req, res) {
  const id = req.params.id;
  const user = req.user?.username || 'unknown';
  console.log(`📘 Fetching student with ID: ${id}`);

  try {
    const [rows] = await pool.query('SELECT * FROM students WHERE student_id = ?', [id]);
    if (rows.length > 0) {
      await logAction('get_student_by_id', user, { id, found: true });
      res.json(rows[0]);
    } else {
      await logAction('get_student_by_id', user, { id, found: false });
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    console.error("❌ Fetch by ID error:", err);
    res.status(500).send(err.message);
  }
}

// Update Student
async function updateStudent(req, res) {
  const id = req.params.id;
  const { firstName, lastName, address, birthday, degreeProgram } = req.body;
  const user = req.user?.username || 'unknown';
  console.log(`✏️ Update request for student ID: ${id}`, req.body);

  try {
    const [result] = await pool.query(
      'UPDATE students SET first_name=?, last_name=?, address=?, birthday=?, degree_program=? WHERE student_id=?',
      [firstName, lastName, address, birthday, degreeProgram, id]
    );
    await logAction('update_student', user, { id, changes: req.body });
    res.json({ message: "Student updated successfully" });
  } catch (err) {
    console.error("❌ Update error:", err);
    res.status(500).send(err.message);
  }
}

// Delete Student
async function deleteStudent(req, res) {
  const id = req.params.id;
  const user = req.user?.username || 'unknown';
  console.log(`🗑️ Delete request for student ID: ${id}`);

  try {
    const [result] = await pool.query('DELETE FROM students WHERE student_id=?', [id]);
    await logAction('delete_student', user, { id, affectedRows: result.affectedRows });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("❌ Delete error:", err);
    res.status(500).send(err.message);
  }
}

module.exports = { addStudent, getStudents, getStudentById, updateStudent, deleteStudent };