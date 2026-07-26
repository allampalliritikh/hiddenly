const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const User = require("../models/user.model");
const generateToken = require("../utils/generateToken");
const uploadToCloudinary = require("../utils/uploadToCloudinary");

const register = async (data, file) => {
  const {
    fullName,
    username,
    email,
    password,
    bio = "",
    city = "",
    website = "",
    instagram = "",
    interests = [],
  } = data;

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    throw new Error("Email or username already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

let avatar = "";

if (file) {
  const uploaded = await uploadToCloudinary(
    file,
    "hiddenly/users"
  );

  avatar = uploaded.url;
}

  let parsedInterests = [];

  if (typeof interests === "string") {
    try {
      parsedInterests = JSON.parse(interests);
    } catch {
      parsedInterests = [];
    }
  } else {
    parsedInterests = interests;
  }

  const user = await User.create({
    fullName,
    username,
    email,
    password: hashedPassword,

    avatar,
    bio,
    city,
    website,
    instagram,
    interests: parsedInterests,
  });

  const token = generateToken(user._id);

  return {
    token,

    user: {
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,

      avatar: user.avatar,
      bio: user.bio,
      city: user.city,
      website: user.website,
      instagram: user.instagram,
      interests: user.interests,

      role: user.role,
    },
  };
};

const login = async ({
  email,
  password,
}) => {
  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new Error(
      "Invalid email or password"
    );
  }

  const isPasswordCorrect =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isPasswordCorrect) {
    throw new Error(
      "Invalid email or password"
    );
  }

  if (user.isBanned) {
    throw new Error(
      "Your account has been suspended. Contact support if you believe this is a mistake."
    );
  }

  const token = generateToken(user._id);

  return {
    token,

    user: {
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,

      avatar: user.avatar,
      bio: user.bio,
      city: user.city,
      website: user.website,
      instagram: user.instagram,
      interests: user.interests,

      role: user.role,
    },
  };
};

const getMe = async (userId) => {
  const user = await User.findById(
    userId
  ).select("-password");

  if (!user) {
    throw new Error(
      "User not found"
    );
  }

  return user;
};

// ================= FORGOT PASSWORD =================

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  // Deliberately don't throw "user not found" — that
  // would let an attacker enumerate registered emails.
  // Caller always gets a generic success response.
  if (!user) {
    return { rawToken: null, user: null };
  }

  const rawToken = crypto
    .randomBytes(32)
    .toString("hex");

  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires =
    Date.now() + 30 * 60 * 1000; // 30 minutes

  await user.save();

  return { rawToken, user };
};

// ================= RESET PASSWORD =================

const resetPassword = async (
  rawToken,
  newPassword
) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  }).select(
    "+resetPasswordToken +resetPasswordExpires"
  );

  if (!user) {
    throw new Error(
      "Reset link is invalid or has expired."
    );
  }

  user.password = await bcrypt.hash(
    newPassword,
    10
  );

  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;

  await user.save();

  const token = generateToken(user._id);

  return {
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
    },
  };
};

module.exports = {
  register,
  login,
  getMe,
  forgotPassword,
  resetPassword,
};