import User from '../models/User.js';

// -------------------------------------------------------------------
// @route   GET /api/profile
// @access  Private
// -------------------------------------------------------------------
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   PUT /api/profile
// @access  Private
// -------------------------------------------------------------------
const updateProfile = async (req, res) => {
  const { name, username, bio, location, profileImage, github, linkedin, twitter, resumeUrl } = req.body;

  try {
    // If username is changing, ensure it is not taken by another user
    if (username) {
      const existing = await User.findOne({ username });
      if (existing && existing._id.toString() !== req.user._id.toString()) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
    }

    // Build update object with only provided fields
    const updates = {};
    if (name         !== undefined) updates.name         = name;
    if (username     !== undefined) updates.username     = username;
    if (bio          !== undefined) updates.bio          = bio;
    if (location     !== undefined) updates.location     = location;
    if (profileImage !== undefined) updates.profileImage = profileImage;
    if (github       !== undefined) updates.github       = github;
    if (linkedin     !== undefined) updates.linkedin     = linkedin;
    if (twitter      !== undefined) updates.twitter      = twitter;
    if (resumeUrl    !== undefined) updates.resumeUrl    = resumeUrl;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

export { getProfile, updateProfile };
