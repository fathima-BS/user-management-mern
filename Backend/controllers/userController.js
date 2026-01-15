const User = require("../models/userModel");
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};


exports.updateProfile = async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.name = req.body.name || user.name;

  if (req.file) {
    user.profileImage = `/uploads/${req.file.filename}`;
  }

  await user.save();

  res.json({
    message: "Profile updated",
    user
  });
};