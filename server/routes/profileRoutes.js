const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/profileController');
const { addProject, updateProject, deleteProject } = require('../controllers/projectController');
const { addSkill, deleteSkill } = require('../controllers/skillController');
const { protect } = require('../middleware/auth');

// All routes here are protected — user must be logged in

// Profile
router.get('/', protect, getProfile);
router.put('/', protect, updateProfile);

// Projects
router.post('/projects', protect, addProject);
router.put('/projects/:id', protect, updateProject);
router.delete('/projects/:id', protect, deleteProject);

// Skills
router.post('/skills', protect, addSkill);
router.delete('/skills/:id', protect, deleteSkill);

// Template selection — saves "minimal" or "dark" to the user document
router.put('/template', protect, async (req, res) => {
  const { templateId } = req.body;

  if (!['minimal', 'dark'].includes(templateId)) {
    return res.status(400).json({ message: 'Invalid template. Choose minimal or dark.' });
  }

  try {
    const User = require('../models/User');
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { templateId },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Custom domain — saves the user's desired domain string (simulated MVP)
router.put('/custom-domain', protect, async (req, res) => {
  const { customDomain } = req.body;

  try {
    const User = require('../models/User');
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { customDomain: customDomain || '' },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
