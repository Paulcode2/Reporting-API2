// jwt - authenticate users
// bcrypt - hash passwords to keep it safe
require("dotenv").config();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Validate user
// Hash Password

const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        msg: "Please Provide username, email and password",
      });
    }
    // Validate if user already exists
    const valUser = await User.findOne({ email });
    if (valUser) {
      return res.status(400).json({
        msg: "Email already exists",
      });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      msg: "User Registered Succefully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      msg: error.message,
    });
  }
};

// login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // validate input
    if (!email || !password) {
      return res.status(400).json({
        msg: "Please provide email and password",
      });
    }
    // check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    // compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        msg: "Invalid password",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    res.status(200).json({
      msg: "Login Successful",
      token,
    });
  } catch (error) {
    res.status(500).json({
      msg: error.message,
    });
  }
};

// 
module.exports = {
  signUp,
  login,
};

// Logged in
// Authenticated Token - create an incident
