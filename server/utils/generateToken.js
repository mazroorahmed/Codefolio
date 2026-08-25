const jwt = require('jsonwebtoken');

// Creates a signed JWT token containing the user's ID.
// We use this after a successful register or login.
// The token expires in 30 days — the user stays logged in for 30 days.
const generateToken = (userId) => {
  return jwt.sign(
    { userId },                   // payload — what we store inside the token
    process.env.JWT_SECRET,       // secret key from .env
    { expiresIn: '30d' }          // token expiry
  );
};

module.exports = generateToken;
