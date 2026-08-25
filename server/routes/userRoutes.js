const express = require('express');
const router = express.Router();
const { getPublicPortfolio } = require('../controllers/userController');

// GET /api/users/portfolio/:username — public, no auth needed
router.get('/portfolio/:username', getPublicPortfolio);

module.exports = router;
