import { Server, Socket } from 'socket.io';
import GameService from '../services/GameService.js';
import RoomService from '../services/RoomService.js';
import TradingService from '../services/TradingService.js';

export const setupSocketHandlers = (io: Server) => {
  const activeRooms = new Map<string, Set<string>>();

  io.on('connection', (socket: Socket) => {
    console.log(`✅ Player connected: ${socket.id}`);

    // Join room
    socket.on('join-room', async (data: { roomId: string; playerId: string }) => {
      try {
        const { roomId, playerId } = data;

        if (!activeRooms.has(roomId)) {
          activeRooms.set(roomId, new Set());
        }

        activeRooms.get(roomId)!.add(playerId);
        socket.join(roomId);

        const room = await RoomService.getRoomById(roomId);
        io.to(roomId).emit('room-updated', room);
        console.log(`📍 Player ${playerId} joined room ${roomId}`);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Leave room
    socket.on('leave-room', (data: { roomId: string; playerId: string }) => {
      try {
        const { roomId, playerId } = data;

        activeRooms.get(roomId)?.delete(playerId);
        socket.leave(roomId);

        io.to(roomId).emit('player-left', { playerId });
        console.log(`👋 Player ${playerId} left room ${roomId}`);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Start game
    socket.on('start-game', async (data: { roomId: string }) => {
      try {
        const { roomId } = data;
        const room = await RoomService.getRoomById(roomId);

        if (!room) {
          socket.emit('error', { message: 'Room not found' });
          return;
        }

        if (room.players.length < 2) {
          socket.emit('error', { message: 'Need at least 2 players' });
          return;
        }

        const game = await GameService.createGame(roomId, room.players, room.settings);
        await RoomService.updateRoomStatus(roomId, 'in-progress');

        io.to(roomId).emit('game-started', game);
        console.log(`🎮 Game started in room ${roomId}`);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Dice roll
    socket.on('roll-dice', async (data: { gameId: string; playerId: string }) => {
      try {
        const { gameId, playerId } = data;
        const result = await GameService.rollDice(gameId, playerId);

        const game = await GameService.getGame(gameId);
        io.to(game.roomId).emit('dice-rolled', { ...result, playerId });
        console.log(`🎲 Dice rolled: ${result.dice1} + ${result.dice2}`);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Move token
    socket.on('move-token', async (data: { gameId: string; playerId: string; position: number }) => {
      try {
        const { gameId, playerId, position } = data;
        const game = await GameService.moveToken(gameId, playerId, position);

        io.to(game.roomId).emit('token-moved', { playerId, position });
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Buy property
    socket.on('buy-property', async (data: { gameId: string; playerId: string; propertyId: string }) => {
      try {
        const { gameId, playerId, propertyId } = data;
        const game = await GameService.buyProperty(gameId, playerId, propertyId);

        io.to(game.roomId).emit('property-purchased', { playerId, propertyId });
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Pay rent
    socket.on(
      'pay-rent',
      async (data: { gameId: string; fromPlayerId: string; toPlayerId: string; amount: number }) => {
        try {
          const { gameId, fromPlayerId, toPlayerId, amount } = data;
          const game = await GameService.payRent(gameId, fromPlayerId, toPlayerId, amount);

          io.to(game.roomId).emit('rent-paid', { fromPlayerId, toPlayerId, amount });
        } catch (error) {
          socket.emit('error', { message: (error as Error).message });
        }
      }
    );

    // Create trade
    socket.on(
      'create-trade',
      async (data: { gameId: string; from: string; to: string; fromItems: any; toItems: any }) => {
        try {
          const { gameId, from, to, fromItems, toItems } = data;
          const trade = await TradingService.createTrade(gameId, from, to, fromItems, toItems);

          const game = await GameService.getGame(gameId);
          io.to(game.roomId).emit('trade-created', trade);
        } catch (error) {
          socket.emit('error', { message: (error as Error).message });
        }
      }
    );

    // Accept trade
    socket.on('accept-trade', async (data: { tradeId: string; gameId: string }) => {
      try {
        const { tradeId, gameId } = data;
        const trade = await TradingService.acceptTrade(tradeId);

        const game = await GameService.getGame(gameId);
        io.to(game.roomId).emit('trade-accepted', trade);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Reject trade
    socket.on('reject-trade', async (data: { tradeId: string; gameId: string }) => {
      try {
        const { tradeId, gameId } = data;
        const trade = await TradingService.rejectTrade(tradeId);

        const game = await GameService.getGame(gameId);
        io.to(game.roomId).emit('trade-rejected', trade);
      } catch (error) {
        socket.emit('error', { message: (error as Error).message });
      }
    });

    // Game chat
    socket.on('send-message', (data: { roomId: string; playerId: string; message: string }) => {
      const { roomId, playerId, message } = data;
      io.to(roomId).emit('message', {
        playerId,
        message,
        timestamp: new Date(),
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`❌ Player disconnected: ${socket.id}`);
    });
  });

  return io;
};
