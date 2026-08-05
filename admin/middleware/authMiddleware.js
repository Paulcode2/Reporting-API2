// jwt token and allow authenticated users make posts
const jwt = require("jsonwebtoken");
require("dotenv").config();

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({
        msg: "Authentication Failed",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];
    // verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Store info
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      msg: "Invalid or expired token",
    });
  }
};

// headers auth

module.exports = authMiddleware;
