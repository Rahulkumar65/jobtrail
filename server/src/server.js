import mongoose from 'mongoose';
import app from './app.js';

const { MONGO_URI = 'mongodb://127.0.0.1:27017/jobtrail', PORT = 5000 } = process.env;

try {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
