const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Student route: View own profile
router.get('/me', authMiddleware, studentController.getOwnProfile);

// Class Teacher route: View class students
router.get('/class', authMiddleware, studentController.getClassStudents);

// Admin routes: CRUD operations
router.post('/', authMiddleware, adminMiddleware, studentController.createStudent);
router.get('/', authMiddleware, adminMiddleware, studentController.getAllStudents);
router.put('/:id', authMiddleware, adminMiddleware, studentController.updateStudent);
router.delete('/:id', authMiddleware, adminMiddleware, studentController.deleteStudent);

module.exports = router;
