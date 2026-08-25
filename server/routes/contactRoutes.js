const express = require('express');
const router = express.Router();
const { sendContactMessage } = require('../controllers/contactController');

// POST /api/contact/:username — public, no auth needed
// The :username tells the backend who to send the email to
router.post('/:username', sendContactMessage);

module.exports = router;
