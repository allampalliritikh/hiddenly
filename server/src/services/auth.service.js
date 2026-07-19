const bcrypt = require("bcryptjs");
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

module.exports = {
  register,
  login,
  getMe,
};