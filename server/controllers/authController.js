import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// -------------------------------------------------------------------
// @route   POST /api/auth/register
// @access  Public
// -------------------------------------------------------------------
const register = async (req, res) => {
  const { username, name, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'Email is already registered' });
    }
    if (await User.findOne({ username })) {
      return res.status(400).json({ message: 'Username is already taken' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      name: name || '',
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      _id:      user._id,
      username: user.username,
      name:     user.name,
      email:    user.email,
      token:    generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// -------------------------------------------------------------------
// @route   POST /api/auth/login
// @access  Public
// -------------------------------------------------------------------
const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
      _id:      user._id,
      username: user.username,
      name:     user.name,
      email:    user.email,
      token:    generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// -------------------------------------------------------------------
// @route   GET /api/auth/me
// @access  Private
// -------------------------------------------------------------------
const getMe = (req, res) => {
  // req.user is set by the protect middleware (password already excluded)
  res.json(req.user);
};

export { register, login, getMe };
