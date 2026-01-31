const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restaurant';
  try {
    await mongoose.connect(uri, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log('MongoDB connected');
  } catch (err) {
    // Log error but do NOT exit the process to allow the server to run in dev mode.
    // This makes debugging easier while you set up MongoDB or Atlas.
    console.error('MongoDB connection error:', err.message);
    // process.exit(1); // intentionally omitted for dev convenience
  }
};

module.exports = connectDB;
