import User from '../models/User.js';

// -------------------------------------------------------------------
// @route   GET /api/users/portfolio/:username
// @access  Public
// -------------------------------------------------------------------
const getPublicPortfolio = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select('-password');
    if (!user) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(user);
  } catch (error) {
    console.error('Get public portfolio error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getPublicPortfolio };
