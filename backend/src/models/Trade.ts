import mongoose from 'mongoose';

const TradeSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    gameId: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    fromItems: {
      properties: [String],
      cash: { type: Number, default: 0 },
    },
    toItems: {
      properties: [String],
      cash: { type: Number, default: 0 },
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'cancelled'],
      default: 'pending',
    },
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
  },
  { collection: 'trades' }
);

export const Trade = mongoose.model('Trade', TradeSchema);
