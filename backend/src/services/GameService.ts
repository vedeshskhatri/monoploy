import { nanoid } from 'nanoid';
import { Game } from '../models/Game.js';
import config from '../config.js';

const BOARD_PROPERTIES = [
  // Corner spaces
  { id: '0', name: 'GO', type: 'corner', position: 0, purchasePrice: 0 },
  { id: '10', name: 'Just Visiting', type: 'corner', position: 10, purchasePrice: 0 },
  { id: '20', name: 'Free Parking', type: 'corner', position: 20, purchasePrice: 0 },
  { id: '30', name: 'Go to Jail', type: 'corner', position: 30, purchasePrice: 0 },
  // Streets, railroads, utilities...
  // (Simplified for brevity - full board in production)
];

export class GameService {
  async createGame(roomId: string, players: any[], settings: any) {
    const gameId = nanoid(12);

    const game = new Game({
      _id: gameId,
      roomId,
      status: 'in-progress',
      players: players.map((p) => ({
        id: p.id,
        name: p.name,
        position: 0,
        cash: settings.startingMoney || config.INITIAL_MONEY,
        properties: [],
        status: 'active',
      })),
      properties: BOARD_PROPERTIES,
      board: BOARD_PROPERTIES,
      currentPlayerIndex: 0,
      eventLog: [],
    });

    await game.save();
    return game.toObject();
  }

  async getGame(gameId: string) {
    const game = await Game.findById(gameId);
    return game?.toObject() || null;
  }

  async rollDice(gameId: string, playerId: string) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const total = dice1 + dice2;

    game.diceRoll = [dice1, dice2];
    await game.save();

    return { dice1, dice2, total };
  }

  async moveToken(gameId: string, playerId: string, newPosition: number) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    const playerIndex = game.players.findIndex((p: any) => p.id === playerId);
    if (playerIndex === -1) throw new Error('Player not found');

    // Handle board loop
    const actualPosition = newPosition % 40;

    // Add event
    const event = {
      id: nanoid(),
      type: 'token_moved',
      playerId,
      timestamp: new Date(),
      details: { from: game.players[playerIndex].position, to: actualPosition },
    };

    game.players[playerIndex].position = actualPosition;
    game.eventLog?.push(event as any);
    game.updatedAt = new Date();

    await game.save();
    return game.toObject();
  }

  async buyProperty(gameId: string, playerId: string, propertyId: string) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    const playerIndex = game.players.findIndex((p: any) => p.id === playerId);
    if (playerIndex === -1) throw new Error('Player not found');

    const property = game.properties.find((p: any) => p.id === propertyId);
    if (!property) throw new Error('Property not found');

    if (property.owner) {
      throw new Error('Property already owned');
    }

    const player = game.players[playerIndex];
    if (player.cash < property.purchasePrice) {
      throw new Error('Insufficient funds');
    }

    property.owner = playerId;
    player.cash -= property.purchasePrice;
    player.properties.push(propertyId);

    // Add event
    const event = {
      id: nanoid(),
      type: 'property_purchased',
      playerId,
      timestamp: new Date(),
      details: { propertyId, price: property.purchasePrice },
    };

    game.eventLog?.push(event as any);
    game.updatedAt = new Date();

    await game.save();
    return game.toObject();
  }

  async payRent(gameId: string, fromPlayerId: string, toPlayerId: string, amount: number) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    const fromIndex = game.players.findIndex((p: any) => p.id === fromPlayerId);
    const toIndex = game.players.findIndex((p: any) => p.id === toPlayerId);

    if (fromIndex === -1 || toIndex === -1) throw new Error('Player not found');

    const fromPlayer = game.players[fromIndex];
    const toPlayer = game.players[toIndex];

    if (fromPlayer.cash < amount) {
      throw new Error('Insufficient funds for rent');
    }

    fromPlayer.cash -= amount;
    toPlayer.cash += amount;

    // Add event
    const event = {
      id: nanoid(),
      type: 'rent_paid',
      playerId: fromPlayerId,
      timestamp: new Date(),
      details: { to: toPlayerId, amount },
    };

    game.eventLog?.push(event as any);
    game.updatedAt = new Date();

    await game.save();
    return game.toObject();
  }

  async endTurn(gameId: string) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    game.currentPlayerIndex = (game.currentPlayerIndex + 1) % game.players.length;
    game.turnPhase = 'roll';
    game.diceRoll = null;
    game.updatedAt = new Date();

    await game.save();
    return game.toObject();
  }

  async checkGameWinner(gameId: string) {
    const game = await Game.findById(gameId);
    if (!game) throw new Error('Game not found');

    const activePlayers = game.players.filter((p: any) => p.status === 'active');
    if (activePlayers.length === 1) {
      game.status = 'completed';
      game.winner = activePlayers[0].id;
      await game.save();
      return game.toObject();
    }

    return null;
  }
}

export default new GameService();
