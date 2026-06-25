const mongoose = require('mongoose');

let isInMemory = false;

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.warn('==================================================');
    console.warn('WARNING: MONGO_URI is not set in environment.');
    console.warn('AUTOMATIC FALLBACK: Running in-memory database mode.');
    console.warn('Note: Data will persist only as long as server runs.');
    console.warn('==================================================');
    isInMemory = true;
    return;
  }

  try {
    // Set a short timeout for quick failover to in-memory mode if DB is missing
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500, // 2.5 seconds timeout
    });
    console.log(`MongoDB Connected successfully: ${mongoose.connection.host}`);
    isInMemory = false;
  } catch (err) {
    console.warn('==================================================');
    console.warn('WARNING: Could not connect to MongoDB server.');
    console.warn('Reason:', err.message);
    console.warn('AUTOMATIC FALLBACK: Running in-memory database mode.');
    console.warn('Note: Data will persist only as long as server runs.');
    console.warn('==================================================');
    isInMemory = true;
  }
};

const getDbMode = () => isInMemory;

module.exports = { connectDB, getDbMode };
