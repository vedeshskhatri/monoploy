'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { roomAPI } from '@/lib/api';
import { generateRoomCode } from '@/lib/gameUtils';

export default function CreateRoom() {
  const [roomName, setRoomName] = useState('My Game Room');
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [isPublic, setIsPublic] = useState(false);
  const [startingMoney, setStartingMoney] = useState(1500);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleCreateRoom = async () => {
    if (!roomName.trim()) {
      setError('Room name is required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await roomAPI.create({
        name: roomName,
        code: generateRoomCode(),
        capacity: maxPlayers,
        isPublic,
        settings: {
          startingMoney,
          maxPlayersPerRoom: maxPlayers,
        },
      });

      const roomId = response.data.id;
      router.push(`/lobby/${roomId}`);
    } catch (err) {
      setError('Failed to create room. Please try again.');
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
          <h1 className="text-3xl font-bold text-white mb-6">Create Game Room</h1>

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {/* Room Name */}
            <div>
              <label className="block text-white font-semibold mb-2">Room Name</label>
              <input
                type="text"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition"
                placeholder="My Game Room"
              />
            </div>

            {/* Max Players */}
            <div>
              <label className="block text-white font-semibold mb-2">Max Players: {maxPlayers}</label>
              <input
                type="range"
                min="2"
                max="8"
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>2</span>
                <span>8</span>
              </div>
            </div>

            {/* Starting Money */}
            <div>
              <label className="block text-white font-semibold mb-2">Starting Money</label>
              <select
                value={startingMoney}
                onChange={(e) => setStartingMoney(parseInt(e.target.value))}
                className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition"
              >
                <option value={1000}>$1000</option>
                <option value={1500}>$1500 (Standard)</option>
                <option value={2000}>$2000</option>
                <option value={3000}>$3000</option>
              </select>
            </div>

            {/* Public/Private */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isPublic"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="isPublic" className="ml-3 text-white font-semibold">
                Make room public
              </label>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreateRoom}
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 active:scale-95"
            >
              {loading ? 'Creating...' : 'Create Room'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
