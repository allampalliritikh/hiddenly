const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const optionalAuth = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.id).select(
      "-password"
    );

    req.user = user || null;

    next();
  } catch (error) {
    req.user = null;
    next();
  }
};

module.exports = optionalAuth;