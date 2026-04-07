import dotenv from 'dotenv';

dotenv.config();

export default {
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/monopoly-online',
  JWT_SECRET: process.env.JWT_SECRET || 'your-secret-key',
  SOCKET_IO_CORS: process.env.SOCKET_IO_CORS || 'http://localhost:3000',
  INITIAL_MONEY: parseInt(process.env.INITIAL_MONEY || '1500'),
  MAX_PLAYERS: parseInt(process.env.MAX_PLAYERS || '8'),
  MIN_PLAYERS: parseInt(process.env.MIN_PLAYERS || '2'),
};
