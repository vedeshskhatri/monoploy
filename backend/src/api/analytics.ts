import express, { Request, Response } from 'express';
import { PlayerStats } from '../models/PlayerStats.js';

const router = express.Router();

// Get player stats
router.get('/player/:playerId', async (req: Request, res: Response) => {
  try {
    const { playerId } = req.params;
    const stats = await PlayerStats.findOne({ playerId });

    if (!stats) {
      return res.json({
        playerId,
        gamesPlayed: 0,
        gamesWon: 0,
        winRate: 0,
        totalPropertiesOwned: 0,
        totalRentCollected: 0,
        averageNetWorth: 0,
      });
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req: Request, res: Response) => {
  try {
    const leaderboard = await PlayerStats.find({})
      .sort({ gamesWon: -1, winRate: -1 })
      .limit(100)
      .lean();

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
