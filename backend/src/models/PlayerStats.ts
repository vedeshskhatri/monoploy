import mongoose from 'mongoose';

const PlayerStatsSchema = new mongoose.Schema(
  {
    playerId: { type: String, required: true, unique: true },
    gamesPlayed: { type: Number, default: 0 },
    gamesWon: { type: Number, default: 0 },
    totalPropertiesOwned: { type: Number, default: 0 },
    totalRentCollected: { type: Number, default: 0 },
    averageNetWorth: { type: Number, default: 0 },
    netWorthHistory: [
      {
        timestamp: Date,
        amount: Number,
      },
    ],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: 'player_stats' }
);

export const PlayerStats = mongoose.model('PlayerStats', PlayerStatsSchema);
