const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Public route for login
router.post('/login', authController.login);

// Protected route for registration (Admin only)
router.post('/register', authMiddleware, adminMiddleware, authController.register);

// Example protected route for testing
router.get('/me', authMiddleware, (req, res) => {
    res.json({ message: 'Access granted', user: req.user });
});

module.exports = router;
