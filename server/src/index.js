import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { mongoRepository } from './model.js';

const { MONGODB_URI, PORT = 5000, CLIENT_ORIGIN } = process.env;

async function start() {
  if (!MONGODB_URI) throw new Error('MONGODB_URI is missing. Create server/.env.');
  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  console.log('Connected to MongoDB');
  createApp(mongoRepository, CLIENT_ORIGIN).listen(PORT, () => {
    console.log('API listening on http://localhost:' + PORT);
  });
}

start().catch((error) => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});
