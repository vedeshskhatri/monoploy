'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiSmile } from 'react-icons/fi';

interface ChatMessage {
  id: string;
  playerId: string;
  playerName: string;
  message: string;
  timestamp: Date;
  emoji?: string;
}

interface GameChatProps {
  messages: ChatMessage[];
  currentPlayerId: string;
  onSendMessage: (message: string) => void;
}

const EMOJI_REACTIONS = ['👍', '😂', '🎉', '😢', '🔥', '💯', '🤔', '🎲'];

export const GameChat: React.FC<GameChatProps> = ({
  messages,
  currentPlayerId,
  onSendMessage,
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);

  const handleSend = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage);
      setNewMessage('');
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setNewMessage((prev) => prev + emoji);
  };

  return (
    <div className="glass rounded-xl overflow-hidden flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-900/50">
        <AnimatePresence>
          {messages.map((msg, idx) => {
            const isCurrentUser = msg.playerId === currentPlayerId;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    isCurrentUser
                      ? 'bg-cyan-500/30 border border-cyan-400/50'
                      : 'bg-slate-700/50 border border-slate-600/50'
                  }`}
                >
                  <p className="text-xs text-slate-400 mb-1">{msg.playerName}</p>
                  <p className="text-white break-words">{msg.message}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700 space-y-2">
        {showEmojis && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-wrap gap-2 p-2 bg-slate-800 rounded-lg"
          >
            {EMOJI_REACTIONS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => handleEmojiClick(emoji)}
                className="text-xl hover:scale-125 transition"
              >
                {emoji}
              </button>
            ))}
          </motion.div>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Message..."
            className="flex-1 bg-slate-800/50 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition"
          />
          <button
            onClick={() => setShowEmojis(!showEmojis)}
            className="p-2 hover:bg-slate-700 rounded-lg transition"
            title="Emoji"
          >
            <FiSmile className="text-white" />
          </button>
          <button
            onClick={handleSend}
            disabled={!newMessage.trim()}
            className="p-2 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-white rounded-lg transition"
          >
            <FiSend />
          </button>
        </div>
      </div>
    </div>
  );
};
