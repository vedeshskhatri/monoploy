'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiHome, FiBarChart2, FiMessageSquare } from 'react-icons/fi';
import { useGameStore } from '@/store/gameStore';
import { useGameSocket } from '@/hooks/useSocket';
import { gameAPI } from '@/lib/api';
import { DiceRoller, PlayerToken, PropertyCard } from '@/components/GameComponents';
import { GameChat } from '@/components/GameChat';
import { TradeBuilder } from '@/components/TradeUI';

export default function GamePage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.gameId as string;

  const [gameState, setGameState] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<any[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [showTrading, setShowTrading] = useState(false);

  const { socket, isConnected, emit, on } = useGameSocket();
  const gameStore = useGameStore();

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const response = await gameAPI.getState(gameId);
        setGameState(response.data);
        gameStore.setGameState(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load game:', err);
        setLoading(false);
      }
    };

    fetchGame();

    // Setup Socket listeners
    if (socket) {
      on('game-state-update', (updatedGame) => {
        setGameState(updatedGame);
      });

      on('dice-rolled', (data) => {
        console.log(`Dice rolled: ${data.dice1} + ${data.dice2}`);
      });

      on('token-moved', (data) => {
        console.log(`Token moved to position ${data.position}`);
      });

      on('message', (data) => {
        setMessages((prev) => [...prev, data]);
      });
    }
  }, [gameId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-spin">🎲</div>
          <p className="text-white">Loading game...</p>
        </div>
      </div>
    );
  }

  if (!gameState) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass p-8 rounded-xl max-w-md w-full text-center"
        >
          <p className="text-red-400 mb-4">Game not found</p>
          <a
            href="/"
            className="text-cyan-400 hover:text-cyan-300 transition"
          >
            ← Back to Home
          </a>
        </motion.div>
      </div>
    );
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isCurrentPlayer = true; // This should check actual player ID

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4"
      >
        {/* Main Game Board */}
        <div className="lg:col-span-3 space-y-4">
          {/* Game Board */}
          <div className="aspect-square bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-6 glass border-2 border-green-700">
            <div className="w-full h-full bg-green-800 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl mb-4">🎲</p>
                <p className="text-slate-300">Game Board</p>
                <p className="text-slate-500 text-sm">(Coming soon)</p>
              </div>
            </div>
          </div>

          {/* Players & Dice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Current Players */}
            <div className="glass p-4 rounded-xl max-h-64 overflow-y-auto">
              <h3 className="text-white font-semibold mb-3">Players</h3>
              <div className="space-y-2">
                {gameState.players.map((player: any, idx: number) => (
                  <PlayerToken
                    key={player.id}
                    name={player.name}
                    color={player.color}
                    position={player.position}
                    cash={player.cash}
                    isCurrentPlayer={idx === gameState.currentPlayerIndex}
                  />
                ))}
              </div>
            </div>

            {/* Dice Roller */}
            <div className="glass p-4 rounded-xl flex flex-col items-center justify-center space-y-4">
              <p className="text-slate-300 text-sm">Current Player: {currentPlayer.name}</p>
              <DiceRoller
                onRoll={() => emit('roll-dice', { gameId, playerId: currentPlayer.id })}
                disabled={!isCurrentPlayer}
                lastRoll={gameState.diceRoll}
                isCurrentPlayer={isCurrentPlayer}
              />
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Properties */}
          <div className="glass p-4 rounded-xl max-h-96 overflow-y-auto">
            <h3 className="text-white font-semibold mb-3">Properties</h3>
            <div className="space-y-2 text-xs">
              {gameState.properties?.slice(0, 5).map((prop: any) => (
                <div key={prop.id} className="bg-slate-700/50 p-2 rounded">
                  <p className="text-white font-semibold">{prop.name}</p>
                  <p className={prop.owner ? 'text-cyan-400' : 'text-slate-400'}>
                    {prop.owner ? 'Owned' : `$${prop.purchasePrice}`}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button
              onClick={() => setShowTrading(!showTrading)}
              className="w-full glass hover:bg-slate-700 p-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition"
            >
              💱 Trading
            </button>

            <button
              onClick={() => setShowChat(!showChat)}
              className="w-full glass hover:bg-slate-700 p-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition"
            >
              <FiMessageSquare /> Chat
            </button>

            <a href="/">
              <button className="w-full glass hover:bg-slate-700 p-3 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition">
                <FiHome /> Leave Game
              </button>
            </a>
          </div>

          {/* Chat Panel */}
          {showChat && (
            <div className="max-h-96">
              <GameChat
                messages={messages}
                currentPlayerId={currentPlayer.id}
                onSendMessage={(msg) => emit('send-message', { gameId, playerId: currentPlayer.id, message: msg })}
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Trading Modal */}
      {showTrading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <TradeBuilder
            currentPlayerId={currentPlayer.id}
            otherPlayers={gameState.players.filter((p: any) => p.id !== currentPlayer.id)}
            properties={gameState.properties}
            onTrade={(data) => {
              emit('create-trade', { gameId, ...data });
              setShowTrading(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
