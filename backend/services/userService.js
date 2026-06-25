const User = require('../models/User');
const { getDbMode } = require('../config/db');

// In-Memory Database Store for Users
const inMemoryUsers = [];
let nextUserId = 1;

const userService = {
  // Create a new user
  createUser: async ({ name, email, password }) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      // Check if user already exists
      const existingUser = inMemoryUsers.find(u => u.email === email.toLowerCase().trim());
      if (existingUser) {
        throw new Error('User already exists');
      }

      const newUser = {
        _id: String(nextUserId++),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password, // This should be pre-hashed in controller or middleware
        createdAt: new Date(),
        updatedAt: new Date()
      };

      inMemoryUsers.push(newUser);
      // Return a copy without sensitive info or as a clean object
      return { ...newUser };
    } else {
      try {
        const newUser = new User({ name, email, password });
        return await newUser.save();
      } catch (err) {
        if (err.code === 11000) {
          throw new Error('User already exists');
        }
        throw err;
      }
    }
  },

  // Find user by email
  findUserByEmail: async (email) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const user = inMemoryUsers.find(u => u.email === email.toLowerCase().trim());
      return user ? { ...user } : null;
    } else {
      return await User.findOne({ email: email.toLowerCase().trim() });
    }
  },

  // Find user by ID
  findUserById: async (id) => {
    const isInMemory = getDbMode();

    if (isInMemory) {
      const user = inMemoryUsers.find(u => u._id === String(id));
      return user ? { ...user } : null;
    } else {
      return await User.findById(id).select('-password');
    }
  }
};

module.exports = userService;
