const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const protect = async (req, res, next) => {
  try {
    let token;

    // Check Authorization Header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Token missing.",
      });
    }

    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch User (without password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
      });
    }

    if (req.user.isBanned) {
      return res.status(403).json({
        success: false,
        message:
          "Your account has been suspended. Contact support if you believe this is a mistake.",
      });
    }

    next();
  } catch (error) {
  console.log(error);

  return res.status(401).json({
    success: false,
    message: error.message,
  });
}
};

module.exports = protect;