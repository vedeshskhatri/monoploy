'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';

interface DiceRollerProps {
  onRoll: () => void;
  disabled: boolean;
  lastRoll?: [number, number];
  isCurrentPlayer: boolean;
}

export const DiceRoller: React.FC<DiceRollerProps> = ({
  onRoll,
  disabled,
  lastRoll,
  isCurrentPlayer,
}) => {
  const [isRolling, setIsRolling] = useState(false);

  const handleRoll = async () => {
    setIsRolling(true);
    onRoll();
    setTimeout(() => setIsRolling(false), 1500);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-4">
        {lastRoll && lastRoll.map((die, idx) => (
          <motion.div
            key={idx}
            animate={isRolling ? { rotateY: 360, rotateZ: 360 } : {}}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg"
          >
            <span className="text-2xl font-bold text-white">{die}</span>
          </motion.div>
        ))}
      </div>

      <button
        onClick={handleRoll}
        disabled={disabled || !isCurrentPlayer || isRolling}
        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-bold rounded-lg transition disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
      >
        {isRolling ? '🎲 Rolling...' : '🎲 Roll Dice'}
      </button>

      {!isCurrentPlayer && (
        <p className="text-yellow-400 text-sm">Waiting for your turn...</p>
      )}
    </div>
  );
};

interface PlayerTokenProps {
  name: string;
  color: string;
  position: number;
  cash: number;
  isCurrentPlayer: boolean;
}

export const PlayerToken: React.FC<PlayerTokenProps> = ({
  name,
  color,
  position,
  cash,
  isCurrentPlayer,
}) => {
  return (
    <motion.div
      animate={{ scale: isCurrentPlayer ? 1.1 : 1 }}
      className="glass p-3 rounded-lg flex items-center gap-3"
    >
      <div
        className="w-8 h-8 rounded-full border-2 border-white flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-semibold truncate">{name}</p>
        <p className="text-slate-400 text-xs">Position: {position}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-cyan-400 font-bold">${cash}</p>
        {isCurrentPlayer && <span className="text-yellow-400 text-xs">Current</span>}
      </div>
    </motion.div>
  );
};

interface PropertyCardProps {
  name: string;
  owner?: string;
  price: number;
  rent: number;
  color?: string;
  houses: number;
  hotels: number;
  mortgaged: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  name,
  owner,
  price,
  rent,
  color,
  houses,
  hotels,
  mortgaged,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`glass p-3 rounded-lg cursor-pointer transition ${
        mortgaged ? 'opacity-50' : ''
      }`}
      style={color ? { borderTop: `4px solid ${color}` } : {}}
    >
      <p className="text-white font-semibold text-sm truncate">{name}</p>
      <div className="mt-2 space-y-1 text-xs">
        <p className="text-slate-400">Price: ${price}</p>
        <p className="text-cyan-400">Rent: ${rent}</p>
        {owner && <p className="text-yellow-400">Owned</p>}
        {mortgaged && <p className="text-red-400">Mortgaged</p>}
        {(houses > 0 || hotels > 0) && (
          <p className="text-green-400">
            {hotels} Hotels {houses} Houses
          </p>
        )}
      </div>
    </motion.div>
  );
};

interface NotificationProps {
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  onClose: () => void;
}

export const Notification: React.FC<NotificationProps> = ({
  type,
  message,
  onClose,
}) => {
  const bgColors = {
    info: 'bg-blue-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${bgColors[type]} text-white p-4 rounded-lg shadow-lg flex items-center justify-between gap-3`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        className="flex-shrink-0 hover:bg-black/20 p-1 rounded"
      >
        <FiX size={18} />
      </button>
    </motion.div>
  );
};

interface ModalProps {
  isOpen: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass p-6 rounded-xl max-w-md w-full max-h-80 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition"
          >
            <FiX size={20} />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
};
