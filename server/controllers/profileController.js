const User = require('../models/User');

// -------------------------------------------------------------------
// @route   GET /api/profile
// @desc    Get the logged-in user's full profile
// @access  Private
// -------------------------------------------------------------------
const getProfile = async (req, res) => {
  try {
    // req.user is set by the protect middleware
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Get profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   PUT /api/profile
// @desc    Update the logged-in user's profile fields
// @access  Private
// -------------------------------------------------------------------
const updateProfile = async (req, res) => {
  // Only allow these fields to be updated — never let the user change password here
  const { name, username, bio, location, profileImage, github, linkedin, twitter, resumeUrl } = req.body;

  try {
    // If username is being changed, make sure it's not already taken by someone else
    if (username) {
      const existing = await User.findOne({ username });
      // existing._id.toString() because MongoDB IDs are objects, not strings
      if (existing && existing._id.toString() !== req.user._id.toString()) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
    }

    // Build an object with only the fields that were sent
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (username !== undefined) updates.username = username;
    if (bio !== undefined) updates.bio = bio;
    if (location !== undefined) updates.location = location;
    if (profileImage !== undefined) updates.profileImage = profileImage;
    if (github !== undefined) updates.github = github;
    if (linkedin !== undefined) updates.linkedin = linkedin;
    if (twitter !== undefined) updates.twitter = twitter;
    if (resumeUrl !== undefined) updates.resumeUrl = resumeUrl;

    // { new: true } returns the updated document instead of the old one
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

module.exports = { getProfile, updateProfile };
