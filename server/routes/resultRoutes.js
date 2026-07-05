const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Subject teacher uploads marks
router.post('/upload', authMiddleware, resultController.uploadMarks);

// Class teacher publishes result
router.post('/publish', authMiddleware, resultController.publishResult);

// Student views own result
router.get('/me', authMiddleware, resultController.getOwnResults);

module.exports = router;
