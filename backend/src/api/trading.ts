import express, { Request, Response } from 'express';
import TradingService from '../services/TradingService.js';
import GameService from '../services/GameService.js';

const router = express.Router();

// Create trade
router.post('/:gameId/trades', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const { from, to, fromItems, toItems } = req.body;

    const trade = await TradingService.createTrade(gameId, from, to, fromItems, toItems);

    // Calculate fairness score
    const game = await GameService.getGame(gameId);
    if (game) {
      const fairness = await TradingService.calculateFairnessScore(game, fromItems, toItems);
      return res.json({ ...trade, fairnessScore: fairness });
    }

    res.status(201).json(trade);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Accept trade
router.post('/:gameId/trades/:tradeId/accept', async (req: Request, res: Response) => {
  try {
    const { tradeId } = req.params;
    const trade = await TradingService.acceptTrade(tradeId);
    res.json(trade);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Reject trade
router.post('/:gameId/trades/:tradeId/reject', async (req: Request, res: Response) => {
  try {
    const { tradeId } = req.params;
    const trade = await TradingService.rejectTrade(tradeId);
    res.json(trade);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get all trades for game
router.get('/:gameId/trades', async (req: Request, res: Response) => {
  try {
    const { gameId } = req.params;
    const trades = await TradingService.getTradesForGame(gameId);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default router;
