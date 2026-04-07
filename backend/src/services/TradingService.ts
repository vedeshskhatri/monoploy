import { nanoid } from 'nanoid';
import { Trade } from '../models/Trade.js';
import { Game } from '../models/Game.js';

export class TradingService {
  async createTrade(gameId: string, from: string, to: string, fromItems: any, toItems: any) {
    const tradeId = nanoid(12);

    const trade = new Trade({
      _id: tradeId,
      gameId,
      from,
      to,
      fromItems,
      toItems,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
    });

    await trade.save();
    return trade.toObject();
  }

  async acceptTrade(tradeId: string) {
    const trade = await Trade.findById(tradeId);
    if (!trade) throw new Error('Trade not found');

    // Get game to update properties
    const game = await Game.findById(trade.gameId);
    if (!game) throw new Error('Game not found');

    const fromPlayer = game.players.find((p: any) => p.id === trade.from);
    const toPlayer = game.players.find((p: any) => p.id === trade.to);

    if (!fromPlayer || !toPlayer) throw new Error('Player not found');

    // Transfer properties
    trade.fromItems.properties.forEach((propId: string) => {
      const propIndex = fromPlayer.properties.indexOf(propId);
      if (propIndex > -1) {
        fromPlayer.properties.splice(propIndex, 1);
      }
      toPlayer.properties.push(propId);

      // Update property owner
      const prop = game.properties.find((p: any) => p.id === propId);
      if (prop) {
        prop.owner = toPlayer.id;
      }
    });

    trade.toItems.properties.forEach((propId: string) => {
      const propIndex = toPlayer.properties.indexOf(propId);
      if (propIndex > -1) {
        toPlayer.properties.splice(propIndex, 1);
      }
      fromPlayer.properties.push(propId);

      // Update property owner
      const prop = game.properties.find((p: any) => p.id === propId);
      if (prop) {
        prop.owner = fromPlayer.id;
      }
    });

    // Transfer cash
    fromPlayer.cash -= trade.fromItems.cash;
    toPlayer.cash += trade.fromItems.cash;
    toPlayer.cash -= trade.toItems.cash;
    fromPlayer.cash += trade.toItems.cash;

    trade.status = 'accepted';
    await trade.save();
    await game.save();

    return trade.toObject();
  }

  async rejectTrade(tradeId: string) {
    const trade = await Trade.findById(tradeId);
    if (!trade) throw new Error('Trade not found');

    trade.status = 'rejected';
    await trade.save();

    return trade.toObject();
  }

  async getTradesForGame(gameId: string) {
    const trades = await Trade.find({ gameId });
    return trades.map((t) => t.toObject());
  }

  async calculateFairnessScore(game: any, fromItems: any, toItems: any): Promise<number> {
    // Simple fairness calculation (0-100)
    let fromValue = fromItems.cash;
    let toValue = toItems.cash;

    fromItems.properties.forEach((propId: string) => {
      const prop = game.properties.find((p: any) => p.id === propId);
      if (prop) fromValue += prop.purchasePrice;
    });

    toItems.properties.forEach((propId: string) => {
      const prop = game.properties.find((p: any) => p.id === propId);
      if (prop) toValue += prop.purchasePrice;
    });

    const diff = Math.abs(fromValue - toValue);
    const totalValue = fromValue + toValue;

    // 50 = perfectly fair, higher = more unbalanced
    const fairness = Math.max(0, 100 - (diff / totalValue) * 200);
    return Math.round(fairness);
  }
}

export default new TradingService();
