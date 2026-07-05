const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Class teacher routes
router.post('/', authMiddleware, attendanceController.markAttendance);
router.get('/', authMiddleware, attendanceController.getAttendance);

// Student routes
router.get('/me', authMiddleware, attendanceController.getOwnAttendance);

module.exports = router;
