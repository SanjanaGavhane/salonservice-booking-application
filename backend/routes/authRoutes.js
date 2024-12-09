// routes/authRoutes.js
const express = require("express");
const { body } = require("express-validator");
const { registerUser, loginUser } = require("../controllers/authController");
const handleValidationErrors = require("../middleware/handleValidationErrors"); // Add the custom middleware

const router = express.Router();

// User Registration Route
router.post(
  "/register",
  [
    // Validate name
    body("name").notEmpty().withMessage("Name is required"),

    // Validate email
    body("email", "Please include a valid email").isEmail().normalizeEmail(),

    // Validate password strength
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters long")
      .matches(/[A-Z]/)
      .withMessage("Password must include at least one uppercase letter")
      .matches(/[a-z]/)
      .withMessage("Password must include at least one lowercase letter")
      .matches(/\d/)
      .withMessage("Password must include at least one number")
      .matches(/[@$!%*?&]/)
      .withMessage("Password must include at least one special character"),
  ],
  handleValidationErrors, // Use the custom middleware here
  registerUser
);

// Login route with validation for email and password
router.post(
  "/login",
  [
    body("email", "Please include a valid email").isEmail().normalizeEmail(),

    body("password", "Password is required").exists(),
  ],
  loginUser
);

module.exports = router;
