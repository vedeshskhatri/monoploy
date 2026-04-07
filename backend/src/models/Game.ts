import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    type: { type: String, enum: ['street', 'railroad', 'utility', 'corner', 'tax'], required: true },
    position: { type: Number, required: true },
    owner: { type: String, default: null },
    purchasePrice: { type: Number, required: true },
    currentRent: { type: Number, default: 0 },
    color: { type: String },
    houses: { type: Number, default: 0 },
    hotels: { type: Number, default: 0 },
    mortgaged: { type: Boolean, default: false },
  },
  { _id: false }
);

const GameEventSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: {
      type: String,
      enum: [
        'property_purchased',
        'rent_paid',
        'player_eliminated',
        'trade_completed',
        'jail',
        'free_parking',
        'go_to_jail',
      ],
      required: true,
    },
    playerId: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    details: { type: mongoose.Schema.Types.Mixed },
  },
  { _id: false }
);

const GameSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    roomId: { type: String, required: true },
    status: { type: String, enum: ['lobby', 'in-progress', 'completed'], default: 'lobby' },
    currentPlayerIndex: { type: Number, default: 0 },
    players: [
      {
        id: String,
        name: String,
        position: Number,
        cash: Number,
        properties: [String],
        status: String,
      },
    ],
    properties: [PropertySchema],
    board: [PropertySchema],
    diceRoll: [Number],
    turnPhase: { type: String, enum: ['roll', 'move', 'action', 'end'], default: 'roll' },
    eventLog: [GameEventSchema],
    winner: { type: String, default: null },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: 'games' }
);

export const Game = mongoose.model('Game', GameSchema);
