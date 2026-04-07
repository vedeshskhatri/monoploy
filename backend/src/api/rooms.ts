import express, { Request, Response } from 'express';
import RoomService from '../services/RoomService.js';
import { generatePlayerId, getPlayerColor } from '../utils/gameUtils.js';

const router = express.Router();

// Create room
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, capacity, isPublic, settings } = req.body;

    const hostPlayer = {
      id: generatePlayerId(),
      name: 'Host',
      avatar: 'default',
      position: 0,
      cash: settings.startingMoney || 1500,
      properties: [],
      status: 'active',
      color: getPlayerColor(0),
      isAI: false,
    };

    const room = await RoomService.createRoom(name, hostPlayer, {
      startingMoney: settings.startingMoney || 1500,
      maxPlayersPerRoom: capacity || 8,
      ...settings,
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get room
router.get('/:roomId', async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    const room = await RoomService.getRoomById(roomId);

    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    res.json(room);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Join room
router.post('/:roomId/join', async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    const { playerName } = req.body;

    const room = await RoomService.getRoomById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    const newPlayer = {
      id: generatePlayerId(),
      name: playerName,
      avatar: 'default',
      position: 0,
      cash: room.settings.startingMoney || 1500,
      properties: [],
      status: 'active',
      color: getPlayerColor(room.players.length),
      isAI: false,
    };

    const updatedRoom = await RoomService.joinRoom(roomId, newPlayer);
    res.json(updatedRoom);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Leave room
router.post('/:roomId/leave', async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    const { playerId } = req.body;

    const room = await RoomService.leaveRoom(roomId, playerId);
    if (room) {
      res.json(room);
    } else {
      res.json({ message: 'Room deleted' });
    }
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// List public rooms
router.get('/', async (req: Request, res: Response) => {
  try {
    const rooms = await RoomService.listPublicRooms();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Delete room
router.delete('/:roomId', async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;
    await RoomService.deleteRoom(roomId);
    res.json({ message: 'Room deleted' });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
