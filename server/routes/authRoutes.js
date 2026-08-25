const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// POST /api/auth/register — create a new account (public)
router.post('/register', register);

// POST /api/auth/login — login and get a token (public)
router.post('/login', login);

// GET /api/auth/me — get current user info (protected — needs token)
router.get('/me', protect, getMe);

module.exports = router;
