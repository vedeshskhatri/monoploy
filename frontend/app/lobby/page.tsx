'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowLeft, FiPlay, FiUsers } from 'react-icons/fi';
import { roomAPI } from '@/lib/api';

export default function LobbyBrowser() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'waiting' | 'in-progress'>('waiting');

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await roomAPI.list();
        const filtered = response.data.filter((r: any) => {
          if (filter === 'waiting') return r.status === 'waiting';
          if (filter === 'in-progress') return r.status === 'in-progress';
          return true;
        });
        setRooms(filtered);
      } catch (err) {
        console.error('Failed to fetch rooms:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, [filter]);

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

        <h1 className="text-4xl font-bold text-white mb-8">Browse Game Rooms</h1>

        {/* Filter */}
        <div className="flex gap-2 mb-8">
          {(['all', 'waiting', 'in-progress'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === f
                  ? 'bg-cyan-500/30 border border-cyan-400 text-cyan-400'
                  : 'glass text-slate-300 hover:text-white'
              }`}
            >
              {f === 'all' ? 'All Rooms' : f === 'waiting' ? 'Waiting to Start' : 'In Progress'}
            </button>
          ))}
        </div>

        {/* Rooms Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🎲</div>
            <p className="text-white">Loading rooms...</p>
          </div>
        ) : rooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rooms.map((room, idx) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-6 rounded-xl hover:border-cyan-400/50 transition cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-white font-bold text-lg group-hover:text-cyan-400 transition">
                      {room.name}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">
                      Code: <span className="text-cyan-400 font-mono">{room.code}</span>
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      room.status === 'waiting'
                        ? 'bg-green-500/30 text-green-400'
                        : 'bg-blue-500/30 text-blue-400'
                    }`}
                  >
                    {room.status === 'waiting' ? 'Waiting' : 'Active'}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-slate-300 flex items-center gap-2 text-sm">
                    <FiUsers size={16} />
                    {room.players?.length || 0}/{room.capacity} Players
                  </p>
                  <p className="text-slate-400 text-sm">
                    Starting Money: ${room.settings?.startingMoney || 1500}
                  </p>
                </div>

                <Link href={`/lobby/${room.id}`}>
                  <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-2 rounded-lg transition">
                    <FiPlay size={16} />
                    {room.status === 'waiting' ? 'Join Room' : 'Watch'}
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-12 rounded-xl text-center"
          >
            <p className="text-slate-400 text-lg mb-4">No rooms available in this category.</p>
            <Link href="/create-room">
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 px-6 rounded-lg transition">
                <FiPlay /> Create a Room
              </button>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
