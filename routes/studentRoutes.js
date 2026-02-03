const express = require('express');
const { addStudent, getStudents, getStudentById, updateStudent, deleteStudent } = require('../controllers/studentController');
const verifyToken = require('../middleware/verifyToken'); // ✅ import middleware

const router = express.Router();

// Protect all student routes with middleware
router.post('/', verifyToken, addStudent);
router.get('/', verifyToken, getStudents);
router.get('/:id', verifyToken, getStudentById);
router.put('/:id', verifyToken, updateStudent);
router.delete('/:id', verifyToken, deleteStudent);

module.exports = router;