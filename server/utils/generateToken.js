import jwt from 'jsonwebtoken';

// Creates a signed JWT token containing the user's ID.
// Used after a successful register or login.
const generateToken = (userId) => {
  return jwt.sign(
    { userId },               // payload stored inside the token
    process.env.JWT_SECRET,   // secret key from .env
    { expiresIn: '30d' }      // token expires after 30 days
  );
};

export default generateToken;
