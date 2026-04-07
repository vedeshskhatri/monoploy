import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import config from './config.js';
import { setupSocketHandlers } from './socket/handlers.js';
import roomsRouter from './api/rooms.js';
import gamesRouter from './api/games.js';
import tradingRouter from './api/trading.js';
import analyticsRouter from './api/analytics.js';

const app = express();
const httpServer = createServer(app);

// Middleware
app.use(
  cors({
    origin: config.SOCKET_IO_CORS,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Socket.io setup
const io = new Server(httpServer, {
  cors: {
    origin: config.SOCKET_IO_CORS,
    credentials: true,
  },
});

// Initialize Socket handlers
setupSocketHandlers(io);

// Database connection
mongoose
  .connect(config.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

// API Routes
app.use('/api/rooms', roomsRouter);
app.use('/api/games', gamesRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/trading', tradingRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Server startup
httpServer.listen(config.PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║     🎲 Multiplayer Monopoly Online - Backend Server 🎲       ║
╚═══════════════════════════════════════════════════════════════╝

✅ Server running on port ${config.PORT}
✅ Environment: ${config.NODE_ENV}
✅ Socket.io enabled
✅ MongoDB: ${config.MONGODB_URI}

Ready for multiplayer gaming! 🚀
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  httpServer.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
