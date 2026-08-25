const mongoose = require('mongoose');

// This function connects to MongoDB using the URI from our .env file
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Log which host we connected to (helpful for debugging)
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Exit the process if we can't connect — no point running without a database
    process.exit(1);
  }
};

module.exports = connectDB;
