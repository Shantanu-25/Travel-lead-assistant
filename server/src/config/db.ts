import mongoose from 'mongoose';
import { env } from './env';

const connectDB = async (retries = 5, delayMs = 2000) => {
  while (retries > 0) {
    try {
      await mongoose.connect(env.MONGODB_URI);
      console.log('✅ Connected to MongoDB');
      return;
    } catch (error) {
      console.error(`❌ MongoDB connection failed. Retries left: ${retries - 1}`, error);
      retries -= 1;
      await new Promise(res => setTimeout(res, delayMs));
    }
  }
  console.error('❌ Could not connect to MongoDB after multiple retries.');
  process.exit(1);
};

export default connectDB;
