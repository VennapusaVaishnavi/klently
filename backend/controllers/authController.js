const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userService = require('../services/userService');

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'student_project_secret_fallback', {
    expiresIn: '30d',
  });
};

const authController = {
  // @desc    Register a new student user
  // @route   POST /api/auth/register
  // @access  Public
  registerUser: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;

      // Server-side validation
      if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please fill in all fields (name, email, password)');
      }

      if (password.length < 6) {
        res.status(400);
        throw new Error('Password must be at least 6 characters long');
      }

      // Check if user already exists
      const userExists = await userService.findUserByEmail(email);
      if (userExists) {
        res.status(400);
        throw new Error('User with this email already exists');
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create user
      const user = await userService.createUser({
        name,
        email,
        password: hashedPassword
      });

      res.status(201).json({
        success: true,
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Authenticate user & get token
  // @route   POST /api/auth/login
  // @access  Public
  authUser: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      // Server-side validation
      if (!email || !password) {
        res.status(400);
        throw new Error('Please enter both email and password');
      }

      // Find user
      const user = await userService.findUserByEmail(email);
      if (!user) {
        res.status(401);
        throw new Error('Invalid email or password');
      }

      // Check password match
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.status(401);
        throw new Error('Invalid email or password');
      }

      res.json({
        success: true,
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Get current user profile
  // @route   GET /api/auth/me
  // @access  Private
  getMe: async (req, res, next) => {
    try {
      // req.user is populated by protect middleware
      res.json({
        success: true,
        user: req.user
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = authController;
