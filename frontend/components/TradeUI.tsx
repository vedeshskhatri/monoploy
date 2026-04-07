'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trade } from '@/types/game';
import { FiCheck, FiX } from 'react-icons/fi';

interface TradeUIProps {
  trade: Trade;
  onAccept: () => void;
  onReject: () => void;
  isCurrentPlayer: boolean;
  fairnessScore?: number;
}

export const TradeUI: React.FC<TradeUIProps> = ({
  trade,
  onAccept,
  onReject,
  isCurrentPlayer,
  fairnessScore,
}) => {
  const getFairnessColor = (score?: number) => {
    if (!score) return 'text-slate-400';
    if (score > 70) return 'text-green-400';
    if (score > 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass p-6 rounded-xl max-w-md w-full"
    >
      <h3 className="text-xl font-bold text-white mb-4">Trade Offer</h3>

      {/* From Player */}
      <div className="space-y-4">
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-slate-400 text-sm mb-2">From: {trade.from.name}</p>
          <div className="space-y-1">
            {trade.fromItems.properties.length > 0 && (
              <>
                <p className="text-slate-300 text-xs font-semibold">Properties:</p>
                {trade.fromItems.properties.map((prop) => (
                  <p key={prop.id} className="text-cyan-400 text-sm">
                    {prop.name}
                  </p>
                ))}
              </>
            )}
            {trade.fromItems.cash > 0 && (
              <p className="text-green-400 text-sm">Cash: ${trade.fromItems.cash}</p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="text-2xl">💱</div>
        </div>

        {/* To Player */}
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-slate-400 text-sm mb-2">To: {trade.to.name}</p>
          <div className="space-y-1">
            {trade.toItems.properties.length > 0 && (
              <>
                <p className="text-slate-300 text-xs font-semibold">Properties:</p>
                {trade.toItems.properties.map((prop) => (
                  <p key={prop.id} className="text-cyan-400 text-sm">
                    {prop.name}
                  </p>
                ))}
              </>
            )}
            {trade.toItems.cash > 0 && (
              <p className="text-green-400 text-sm">Cash: ${trade.toItems.cash}</p>
            )}
          </div>
        </div>

        {/* Fairness Score */}
        {fairnessScore && (
          <div className="bg-slate-800/50 p-3 rounded-lg">
            <p className="text-slate-400 text-xs mb-1">Fairness Score</p>
            <div className={`text-lg font-bold ${getFairnessColor(fairnessScore)}`}>
              {fairnessScore}% Fair
            </div>
          </div>
        )}

        {/* Actions */}
        {isCurrentPlayer && trade.status === 'pending' && (
          <div className="flex gap-2 mt-6">
            <button
              onClick={onAccept}
              className="flex-1 flex items-center justify-center gap-2 bg-green-500/30 hover:bg-green-500/50 border border-green-500 text-green-400 font-semibold py-2 rounded-lg transition"
            >
              <FiCheck />
              Accept
            </button>
            <button
              onClick={onReject}
              className="flex-1 flex items-center justify-center gap-2 bg-red-500/30 hover:bg-red-500/50 border border-red-500 text-red-400 font-semibold py-2 rounded-lg transition"
            >
              <FiX />
              Reject
            </button>
          </div>
        )}

        {trade.status !== 'pending' && (
          <div className="text-center mt-4">
            <p className={`font-semibold ${trade.status === 'accepted' ? 'text-green-400' : 'text-red-400'}`}>
              {trade.status.charAt(0).toUpperCase() + trade.status.slice(1)}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

interface TradeBuilderProps {
  currentPlayerId: string;
  otherPlayers: any[];
  properties: any[];
  onTrade: (data: any) => void;
}

export const TradeBuilder: React.FC<TradeBuilderProps> = ({
  currentPlayerId,
  otherPlayers,
  properties,
  onTrade,
}) => {
  const [selectedPlayer, setSelectedPlayer] = React.useState<string>('');
  const [fromProps, setFromProps] = React.useState<string[]>([]);
  const [toProps, setToProps] = React.useState<string[]>([]);
  const [fromCash, setFromCash] = React.useState(0);
  const [toCash, setToCash] = React.useState(0);

  const handleTrade = () => {
    if (!selectedPlayer) return;

    onTrade({
      to: selectedPlayer,
      fromItems: { properties: fromProps, cash: fromCash },
      toItems: { properties: toProps, cash: toCash },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass p-6 rounded-xl max-w-2xl w-full"
    >
      <h3 className="text-xl font-bold text-white mb-4">Create Trade</h3>

      <div className="space-y-4">
        {/* Select Player */}
        <div>
          <label className="block text-slate-300 text-sm font-semibold mb-2">Trade With:</label>
          <select
            value={selectedPlayer}
            onChange={(e) => setSelectedPlayer(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-400/50"
          >
            <option value="">Select Player</option>
            {otherPlayers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Two columns for offers */}
        <div className="grid grid-cols-2 gap-4">
          {/* My Offer */}
          <div className="space-y-3">
            <p className="text-slate-300 text-sm font-semibold">My Offer</p>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Properties</label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {properties
                  .filter((p) => p.owner === currentPlayerId)
                  .map((prop) => (
                    <label key={prop.id} className="flex items-center gap-2 text-white">
                      <input
                        type="checkbox"
                        checked={fromProps.includes(prop.id)}
                        onChange={(e) =>
                          setFromProps(
                            e.target.checked
                              ? [...fromProps, prop.id]
                              : fromProps.filter((id) => id !== prop.id)
                          )
                        }
                        className="rounded"
                      />
                      <span className="text-sm">{prop.name}</span>
                    </label>
                  ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Cash</label>
              <input
                type="number"
                min="0"
                value={fromCash}
                onChange={(e) => setFromCash(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-2 py-1 text-white text-sm"
              />
            </div>
          </div>

          {/* Their Offer */}
          <div className="space-y-3">
            <p className="text-slate-300 text-sm font-semibold">Their Offer</p>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Properties</label>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {properties
                  .filter((p) => p.owner === selectedPlayer)
                  .map((prop) => (
                    <label key={prop.id} className="flex items-center gap-2 text-white">
                      <input
                        type="checkbox"
                        checked={toProps.includes(prop.id)}
                        onChange={(e) =>
                          setToProps(
                            e.target.checked
                              ? [...toProps, prop.id]
                              : toProps.filter((id) => id !== prop.id)
                          )
                        }
                        className="rounded"
                      />
                      <span className="text-sm">{prop.name}</span>
                    </label>
                  ))}
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Cash</label>
              <input
                type="number"
                min="0"
                value={toCash}
                onChange={(e) => setToCash(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-2 py-1 text-white text-sm"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleTrade}
          disabled={!selectedPlayer || (fromProps.length === 0 && fromCash === 0)}
          className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-bold py-2 rounded-lg transition"
        >
          Send Trade Offer
        </button>
      </div>
    </motion.div>
  );
};
