const User = require("../models/userModel");

exports.getUsers = async (req, res) => {
  const search = req.query.search || "";

  const users = await User.find({
    name: { $regex: search, $options: "i" } ,
    role: { $ne: "admin" }

  });

  res.json(users);
};


exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};


exports.updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
};
