import mongoose from 'mongoose';

const PlayerSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    avatar: { type: String, default: 'default' },
    position: { type: Number, default: 0 },
    cash: { type: Number, required: true },
    properties: [{ type: String }],
    jailTurns: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['active', 'bankrupt', 'eliminated'],
      default: 'active',
    },
    netWorth: { type: Number, default: 0 },
    color: { type: String, required: true },
    isAI: { type: Boolean, default: false },
  },
  { _id: false }
);

const GameSettingsSchema = new mongoose.Schema(
  {
    startingMoney: { type: Number, default: 1500 },
    rentMultiplier: { type: Number, default: 1 },
    jailBailCost: { type: Number, default: 50 },
    maxTurns: { type: Number, default: 1000 },
    aiDifficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    enableUndoVoting: { type: Boolean, default: true },
    maxPlayersPerRoom: { type: Number, default: 8 },
  },
  { _id: false }
);

const RoomSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    host: { type: PlayerSchema, required: true },
    players: [PlayerSchema],
    spectators: [PlayerSchema],
    capacity: { type: Number, default: 8 },
    isPublic: { type: Boolean, default: false },
    status: { type: String, enum: ['waiting', 'in-progress', 'completed'], default: 'waiting' },
    settings: { type: GameSettingsSchema, default: () => ({}) },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: 'rooms' }
);

export const Room = mongoose.model('Room', RoomSchema);
