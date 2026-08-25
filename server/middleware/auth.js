const jwt = require('jsonwebtoken');
const User = require('../models/User');

// This middleware runs before any protected route handler.
// It checks that the request has a valid JWT token.
const protect = async (req, res, next) => {
  let token;

  // JWT is sent in the Authorization header as: "Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    // Extract just the token part (remove "Bearer ")
    token = req.headers.authorization.split(' ')[1];
  }

  // If no token was found, deny access
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }

  try {
    // Verify the token using our JWT_SECRET from .env
    // If valid, decoded will contain the payload we put in (userId)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user to the request object (minus the password)
    // This lets any route handler access req.user
    req.user = await User.findById(decoded.userId).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized, user not found' });
    }

    // Token is valid — move on to the actual route handler
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorized, invalid token' });
  }
};

module.exports = { protect };
