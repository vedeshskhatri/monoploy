'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { roomAPI } from '@/lib/api';

export default function JoinRoom() {
  const [roomCode, setRoomCode] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleJoinRoom = async () => {
    if (!roomCode.trim() || !playerName.trim()) {
      setError('Please enter both room code and player name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await roomAPI.join(roomCode, {
        playerName,
        avatarIndex: Math.floor(Math.random() * 10),
      });

      const roomId = response.data.id;
      router.push(`/lobby/${roomId}`);
    } catch (err) {
      setError('Failed to join room. Please check the room code.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4 flex items-center justify-center">
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link href="/" className="text-slate-400 hover:text-white text-sm mb-6 inline-block">
          ← Back to Home
        </Link>

        <div className="glass p-8 rounded-2xl">
          <h1 className="text-3xl font-bold text-white mb-6">Join Game Room</h1>

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {/* Room Code */}
            <div>
              <label className="block text-white font-semibold mb-2">Room Code</label>
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition uppercase tracking-widest text-center text-xl font-bold"
                placeholder="ABCD12"
                maxLength={6}
              />
            </div>

            {/* Player Name */}
            <div>
              <label className="block text-white font-semibold mb-2">Your Name</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition"
                placeholder="Player"
              />
            </div>

            {/* Join Button */}
            <button
              onClick={handleJoinRoom}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              {loading ? 'Joining...' : 'Join Room'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
