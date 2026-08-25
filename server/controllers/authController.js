const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// -------------------------------------------------------------------
// @route   POST /api/auth/register
// @desc    Create a new user account
// @access  Public
// -------------------------------------------------------------------
const register = async (req, res) => {
  const { username, name, email, password } = req.body;

  // Basic input validation
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    // Check if email is already registered
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    // Check if username is already taken
    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({ message: 'Username is already taken' });
    }

    // Hash the password before saving — never store plain text passwords
    // bcrypt salt rounds = 10 (good balance between security and speed)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the new user in MongoDB
    const user = await User.create({
      username,
      name: name || '',
      email,
      password: hashedPassword,
    });

    // Respond with user info + token so the frontend can log them in immediately
    res.status(201).json({
      _id: user._id,
      username: user.username,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// -------------------------------------------------------------------
// @route   POST /api/auth/login
// @desc    Authenticate user and return a token
// @access  Public
// -------------------------------------------------------------------
const login = async (req, res) => {
  const { email, password } = req.body;

  // Basic input validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare the plain text password with the hashed one in the database
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Credentials are correct — return user info + token
    res.json({
      _id: user._id,
      username: user.username,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// -------------------------------------------------------------------
// @route   GET /api/auth/me
// @desc    Get the currently logged-in user's data
// @access  Private (requires token)
// -------------------------------------------------------------------
const getMe = async (req, res) => {
  // req.user is set by the protect middleware — it's the logged-in user
  // We already excluded the password in the middleware (.select('-password'))
  res.json(req.user);
};

module.exports = { register, login, getMe };
