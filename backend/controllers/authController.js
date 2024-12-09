const User = require("../models/users");
const { validationResult } = require("express-validator"); // for input validation
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();

const handleError = (
  res,
  error,
  message = "Something went wrong",
  statusCode = 500
) => {
  console.error(error);
  res.status(statusCode).json({ message: message });
};

// Register User
const registerUser = async (req, res) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create a new user (without isAdmin flag)
    user = new User({ name, email, password });

    // Save user to the database
    await user.save();

    // Respond with success message
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    handleError(res, error, "Registration failed");
  }
};

// Login User
const loginUser = async (req, res) => {
  // Validate request
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const payload = { email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Debugging Logs
    console.log("Generated Token:", token);
    console.log("Email:", user.email);

    res.status(200).json({
      message: "Login successful",
      token,
      email: user.email,
    });
  } catch (error) {
    handleError(res, error, "Login failed");
  }
};

module.exports = { registerUser, loginUser };
