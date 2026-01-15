const express = require("express");
const protect = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/adminMiddleware");
const {getUsers,deleteUser,updateUser} = require("../controllers/adminController");

const router = express.Router();

router.get("/users", protect, isAdmin, getUsers);
router.delete("/user/:id", protect, isAdmin, deleteUser);
router.put("/user/:id", protect, isAdmin, updateUser);

module.exports = router;
