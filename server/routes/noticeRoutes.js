const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, noticeController.createNotice);
router.get('/', authMiddleware, noticeController.getNotices);

module.exports = router;
