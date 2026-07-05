const express = require('express');
const router = express.Router();
const homeworkController = require('../controllers/homeworkController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, homeworkController.createHomework);
router.get('/pending', authMiddleware, homeworkController.getPendingHomework);
router.put('/:id/publish', authMiddleware, homeworkController.publishHomework);
router.get('/me', authMiddleware, homeworkController.getStudentHomework);

module.exports = router;
