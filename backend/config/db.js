const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/transitops';

  await mongoose.connect(mongoUri);
  console.log('Database connected');
};

module.exports = connectDB;
