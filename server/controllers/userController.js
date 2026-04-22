const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// @desc  Register user
// @route POST /api/users/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, message: "Email already registered" });

    const user = await User.create({ name, email, password });
    res.status(201).json({
      success: true,
      user: { _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// @desc  Login user
// @route POST /api/users/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ success: false, message: "Invalid credentials" });

    res.json({
      success: true,
      user: { _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin },
      token: generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc  Get profile
// @route GET /api/users/profile
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  res.json({ success: true, user });
};

// @desc  Update profile
// @route PUT /api/users/profile
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.name = req.body.name || user.name;
    user.address = req.body.address || user.address;
    if (req.body.password) user.password = req.body.password;
    const updated = await user.save();
    res.json({
      success: true,
      user: { _id: updated._id, name: updated.name, email: updated.email, address: updated.address },
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = { registerUser, loginUser, getUserProfile, updateUserProfile };
