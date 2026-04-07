import { create } from 'zustand';
import { GameState, Room, Player, Notification, Trade } from '@/types/game';

interface GameStore {
  gameState: GameState | null;
  room: Room | null;
  currentPlayer: Player | null;
  notifications: Notification[];
  trades: Trade[];
  selectedProperties: string[];
  darkMode: boolean;
  
  // Game actions
  setGameState: (state: GameState) => void;
  updateGameState: (updates: Partial<GameState>) => void;
  
  // Room actions
  setRoom: (room: Room) => void;
  updateRoom: (updates: Partial<Room>) => void;
  
  // Player actions
  setCurrentPlayer: (player: Player) => void;
  updateCurrentPlayer: (updates: Partial<Player>) => void;
  
  // Notification actions
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  
  // Trade actions
  addTrade: (trade: Trade) => void;
  updateTrade: (tradeId: string, updates: Partial<Trade>) => void;
  removeTrade: (tradeId: string) => void;
  
  // UI actions
  toggleDarkMode: () => void;
  setSelectedProperties: (propertyIds: string[]) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  gameState: null,
  room: null,
  currentPlayer: null,
  notifications: [],
  trades: [],
  selectedProperties: [],
  darkMode: true,

  setGameState: (state) => set({ gameState: state }),
  updateGameState: (updates) =>
    set((state) => ({
      gameState: state.gameState ? { ...state.gameState, ...updates } : null,
    })),

  setRoom: (room) => set({ room }),
  updateRoom: (updates) =>
    set((state) => ({
      room: state.room ? { ...state.room, ...updates } : null,
    })),

  setCurrentPlayer: (player) => set({ currentPlayer: player }),
  updateCurrentPlayer: (updates) =>
    set((state) => ({
      currentPlayer: state.currentPlayer
        ? { ...state.currentPlayer, ...updates }
        : null,
    })),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [...state.notifications, notification],
    })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  addTrade: (trade) =>
    set((state) => ({
      trades: [...state.trades, trade],
    })),
  updateTrade: (tradeId, updates) =>
    set((state) => ({
      trades: state.trades.map((t) =>
        t.id === tradeId ? { ...t, ...updates } : t
      ),
    })),
  removeTrade: (tradeId) =>
    set((state) => ({
      trades: state.trades.filter((t) => t.id !== tradeId),
    })),

  toggleDarkMode: () =>
    set((state) => {
      const newMode = !state.darkMode;
      if (typeof window !== 'undefined') {
        localStorage.setItem('darkMode', JSON.stringify(newMode));
      }
      return { darkMode: newMode };
    }),

  setSelectedProperties: (propertyIds) =>
    set({ selectedProperties: propertyIds }),
}));
