'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiPlay, FiSettings, FiBarChart2, FiLogOut } from 'react-icons/fi';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
      <motion.div
        className="w-full max-w-md"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Logo */}
        <motion.div variants={item} className="text-center mb-12">
          <div className="inline-block p-4 glass rounded-2xl mb-6">
            <div className="text-6xl">🎲</div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Monopoly Online</h1>
          <p className="text-slate-400">Premium Multiplayer Board Game</p>
        </motion.div>

        {/* Menu Options */}
        <motion.div variants={item} className="space-y-4 mb-8">
          <Link href="/create-room">
            <button className="w-full glass hover:bg-slate-700 p-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all hover:border-cyan-400/50">
              <FiPlay size={20} />
              Create Game
            </button>
          </Link>

          <Link href="/join-room">
            <button className="w-full glass hover:bg-slate-700 p-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all hover:border-cyan-400/50">
              <FiLogOut size={20} />
              Join Game
            </button>
          </Link>

          <Link href="/lobby">
            <button className="w-full glass hover:bg-slate-700 p-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all hover:border-cyan-400/50">
              <FiSettings size={20} />
              Browse Rooms
            </button>
          </Link>

          <Link href="/analytics">
            <button className="w-full glass hover:bg-slate-700 p-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all hover:border-cyan-400/50">
              <FiBarChart2 size={20} />
              Analytics
            </button>
          </Link>
        </motion.div>

        {/* Features */}
        <motion.div variants={item} className="glass p-6 rounded-xl">
          <h3 className="text-white font-semibold mb-4">✨ Features</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>✓ Real-time multiplayer (2-8 players)</li>
            <li>✓ Advanced trading system</li>
            <li>✓ AI players with personalities</li>
            <li>✓ Analytics dashboard</li>
            <li>✓ Custom room settings</li>
            <li>✓ In-game chat & emojis</li>
          </ul>
        </motion.div>

        {/* Footer */}
        <motion.div variants={item} className="text-center mt-8 text-slate-400 text-sm">
          <p>Built with ❤️ for premium gaming experience</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
