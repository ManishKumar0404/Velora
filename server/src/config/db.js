const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer;

const connectToMongo = async (uri) => {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 3000
  });
};

const connectToMemoryMongo = async () => {
  if (!memoryServer) {
    memoryServer = await MongoMemoryServer.create({
      binary: {
        version: '7.0.24',
        arch: 'x64'
      }
    });
  }

  const uri = memoryServer.getUri('ecommerce_store');
  await connectToMongo(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host} (memory)`);
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (uri) {
    try {
      await connectToMongo(uri);
      console.log(`MongoDB connected: ${mongoose.connection.host}`);
      return;
    } catch (error) {
      console.warn(`MongoDB connection failed, falling back to in-memory database: ${error.message}`);
    }
  }

  await connectToMemoryMongo();
};

module.exports = connectDB;
