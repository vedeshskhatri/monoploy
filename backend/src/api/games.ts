import express, { Request, Response } from 'express';
import GameService from '../services/GameService.js';
import RoomService from '../services/RoomService.js';

const router = express.Router();

// Start game
router.post('/:roomId/start', async (req: Request, res: Response) => {
  try {
    const { roomId } = req.params;

    const room = await RoomService.getRoomById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    const game = await GameService.createGame(roomId, room.players, room.settings);

    // Update room status
    await RoomService.updateRoomStatus(roomId, 'in-progress');

    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get game state
router.get('/:gameId', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const game = await GameService.getGame(gameId);

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Roll dice
router.post('/:gameId/roll-dice', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { playerId } = req.body;

    const result = await GameService.rollDice(gameId, playerId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Move token
router.post('/:gameId/move-token', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { playerId, position } = req.body;

    const game = await GameService.moveToken(gameId, playerId, position);
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Buy property
router.post('/:gameId/buy-property', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { playerId, propertyId } = req.body;

    const game = await GameService.buyProperty(gameId, playerId, propertyId);
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Pay rent
router.post('/:gameId/pay-rent', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { fromPlayerId, toPlayerId, amount } = req.body;

    const game = await GameService.payRent(gameId, fromPlayerId, toPlayerId, amount);
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// End turn
router.post('/:gameId/end-turn', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const game = await GameService.endTurn(gameId);
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
