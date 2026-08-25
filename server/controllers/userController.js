const User = require('../models/User');

// -------------------------------------------------------------------
// @route   GET /api/users/portfolio/:username
// @desc    Get a user's public portfolio data by username
// @access  Public — no login required
// -------------------------------------------------------------------
const getPublicPortfolio = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      // Never send the password to the frontend
      .select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get public portfolio error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getPublicPortfolio };
