'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { analyticsAPI } from '@/lib/api';
import { FiArrowLeft, FiTrendingUp } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AnalyticsPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await analyticsAPI.getLeaderboard();
        setLeaderboard(response.data);
      } catch (err) {
        console.error('Failed to load leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">📊</div>
          <p className="text-white">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <Link href="/" className="text-slate-400 hover:text-white text-sm mb-6 inline-flex items-center gap-2">
          <FiArrowLeft /> Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-white mb-8">📊 Analytics & Leaderboard</h1>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Games', value: leaderboard.reduce((sum, p) => sum + p.gamesPlayed, 0) },
            { label: 'Total Wins', value: leaderboard.reduce((sum, p) => sum + p.gamesWon, 0) },
            { label: 'Top Player', value: leaderboard[0]?.name || 'N/A' },
            { label: 'Highest Win Rate', value: leaderboard[0]?.winRate ? `${leaderboard[0].winRate.toFixed(1)}%` : 'N/A' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-4 rounded-xl"
            >
              <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 rounded-xl"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FiTrendingUp /> Top Players
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="px-4 py-3 text-slate-400">Rank</th>
                  <th className="px-4 py-3 text-slate-400">Player</th>
                  <th className="px-4 py-3 text-slate-400">Games</th>
                  <th className="px-4 py-3 text-slate-400">Wins</th>
                  <th className="px-4 py-3 text-slate-400">Win Rate</th>
                  <th className="px-4 py-3 text-slate-400">Avg Net Worth</th>
                  <th className="px-4 py-3 text-slate-400">Total Rent</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.slice(0, 10).map((player, idx) => (
                  <motion.tr
                    key={player.playerId}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-slate-700 hover:bg-slate-800/50 transition"
                  >
                    <td className="px-4 py-3">
                      <span className="text-cyan-400 font-bold">#{idx + 1}</span>
                    </td>
                    <td className="px-4 py-3 text-white">{player.playerId}</td>
                    <td className="px-4 py-3 text-slate-300">{player.gamesPlayed}</td>
                    <td className="px-4 py-3 text-green-400 font-semibold">{player.gamesWon}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`${
                          player.winRate > 50 ? 'text-green-400' : 'text-slate-300'
                        } font-semibold`}
                      >
                        {player.winRate.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      ${player.averageNetWorth?.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      ${player.totalRentCollected?.toLocaleString()}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Empty State */}
        {leaderboard.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-12 rounded-xl text-center"
          >
            <p className="text-slate-400 text-lg">No leaderboard data available yet.</p>
            <p className="text-slate-500 text-sm mt-2">Play some games to see stats!</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
