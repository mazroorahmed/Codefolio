const User = require('../models/User');

// -------------------------------------------------------------------
// @route   POST /api/skills
// @desc    Add a new skill to the logged-in user's profile
// @access  Private
// -------------------------------------------------------------------
const addSkill = async (req, res) => {
  const { name, category } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Skill name is required' });
  }

  try {
    const user = await User.findById(req.user._id);

    const newSkill = {
      name,
      category: category || 'Other',
    };

    user.skills.push(newSkill);
    await user.save();

    res.status(201).json(user.skills);
  } catch (error) {
    console.error('Add skill error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// -------------------------------------------------------------------
// @route   DELETE /api/skills/:id
// @desc    Delete a skill
// @access  Private
// -------------------------------------------------------------------
const deleteSkill = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const skill = user.skills.id(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    skill.deleteOne();
    await user.save();

    res.json(user.skills);
  } catch (error) {
    console.error('Delete skill error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addSkill, deleteSkill };
