const express = require("express");
const { register, login, getProfile, updateProfile } = require("../Controllers/auth.controller.js");
const { authMiddleware } = require("../Middleware/auth.Middleware.js");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getProfile); // Added /me alias
router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);

module.exports = router;
