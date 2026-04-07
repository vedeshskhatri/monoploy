'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiPlay, FiCopy, FiUsers } from 'react-icons/fi';
import { useGameStore } from '@/store/gameStore';
import { useGameSocket } from '@/hooks/useSocket';
import { roomAPI, gameAPI } from '@/lib/api';
import { PlayerToken } from '@/components/GameComponents';

export default function LobbyPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.roomId as string;

  const [room, setRoom] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [readyPlayers, setReadyPlayers] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);

  const { socket, isConnected, emit } = useGameSocket();
  const gameStore = useGameStore();

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const response = await roomAPI.get(roomId);
        setRoom(response.data);
        setIsHost(true); // This should be checked against actual host
        gameStore.setRoom(response.data);
        setLoading(false);

        // Join room socket
        if (socket && isConnected) {
          emit('join-room', { roomId, playerId: response.data.players[0].id });
        }
      } catch (err) {
        setError('Failed to load room');
        setLoading(false);
      }
    };

    fetchRoom();
  }, [roomId]);

  const handleStartGame = async () => {
    if (!isHost || room.players.length < 2) return;

    try {
      const gameResponse = await gameAPI.start(roomId);
      emit('start-game', { roomId });
      router.push(`/game/${gameResponse.data.id}`);
    } catch (err) {
      setError('Failed to start game');
    }
  };

  const handleCopyCode = () => {
    if (room?.code) {
      navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">🎲</div>
          <p className="text-white">Loading room...</p>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <div className="glass p-8 rounded-xl max-w-md w-full text-center">
          <p className="text-red-400 mb-4">{error || 'Room not found'}</p>
          <Link
            href="/"
            className="text-cyan-400 hover:text-cyan-300 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="glass p-6 rounded-xl mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">{room.name}</h1>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <p className="text-slate-400">
                Room Code:{' '}
                <span className="text-cyan-400 font-bold text-lg">{room.code}</span>
              </p>
              <p className="text-slate-400">
                Players: {room.players.length}/{room.capacity}
              </p>
            </div>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-2 bg-cyan-500/30 hover:bg-cyan-500/50 border border-cyan-400 px-4 py-2 rounded-lg text-cyan-400 transition"
            >
              <FiCopy size={18} />
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
        </div>

        {/* Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="glass p-4 rounded-xl">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <FiUsers /> Game Settings
            </h3>
            <div className="space-y-2 text-sm text-slate-300">
              <p>Starting Money: ${room.settings.startingMoney}</p>
              <p>AI Difficulty: {room.settings.aiDifficulty}</p>
              <p>Undo Voting: {room.settings.enableUndoVoting ? 'Enabled' : 'Disabled'}</p>
            </div>
          </div>

          {/* Players */}
          <div className="glass p-4 rounded-xl">
            <h3 className="text-white font-semibold mb-3">Players</h3>
            <div className="space-y-2">
              {room.players.map((player: any) => (
                <PlayerToken
                  key={player.id}
                  name={player.name}
                  color={player.color}
                  position={player.position}
                  cash={player.cash}
                  isCurrentPlayer={false}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link href="/" className="flex-1">
            <button className="w-full glass hover:bg-slate-700 p-3 rounded-lg text-white font-semibold transition">
              ← Leave Room
            </button>
          </Link>

          {isHost && (
            <button
              onClick={handleStartGame}
              disabled={room.players.length < 2}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition disabled:cursor-not-allowed"
            >
              <FiPlay /> Start Game
            </button>
          )}
        </div>

        {/* Info */}
        {!isHost && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-slate-400 mt-6 text-sm"
          >
            Waiting for host to start the game...
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
