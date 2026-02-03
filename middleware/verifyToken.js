const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  console.log('🔐 verifyToken - Authorization header:', req.headers.authorization);
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    console.warn('🔐 verifyToken - No token provided');
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, 'secretkey');
    req.user = { id: decoded.id, role: decoded.role, username: decoded.username };
    next();
  } catch (err) {
    console.error('🔐 verifyToken - Token verification failed:', err.message);
    res.status(403).json({ message: "Invalid token" });
  }
}

module.exports = verifyToken;