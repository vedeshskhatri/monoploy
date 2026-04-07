// Game types shared between frontend and backend
export interface Player {
  id: string;
  name: string;
  avatar: string;
  position: number;
  cash: number;
  properties: string[];
  jailTurns: number;
  status: 'active' | 'bankrupt' | 'eliminated';
  netWorth: number;
  color: string;
  isAI: boolean;
}

export interface Property {
  id: string;
  name: string;
  type: 'street' | 'railroad' | 'utility' | 'corner' | 'tax';
  position: number;
  owner: string | null;
  purchasePrice: number;
  currentRent: number;
  color?: string;
  houses: number;
  hotels: number;
  mortgaged: boolean;
}

export interface GameState {
  id: string;
  roomId: string;
  status: 'lobby' | 'in-progress' | 'completed';
  players: Player[];
  properties: Property[];
  currentPlayerIndex: number;
  diceRoll: [number, number] | null;
  turnPhase: 'roll' | 'move' | 'action' | 'end';
  eventLog: GameEvent[];
  winner: Player | null;
}

export interface GameEvent {
  id: string;
  type:
    | 'property_purchased'
    | 'rent_paid'
    | 'player_eliminated'
    | 'trade_completed'
    | 'jail'
    | 'free_parking'
    | 'go_to_jail'
    | 'token_moved';
  playerId: string;
  timestamp: Date;
  details: Record<string, any>;
}

export interface Room {
  id: string;
  code: string;
  name: string;
  host: Player;
  players: Player[];
  spectators: Player[];
  capacity: number;
  isPublic: boolean;
  status: 'waiting' | 'in-progress' | 'completed';
  settings: GameSettings;
  createdAt: Date;
}

export interface GameSettings {
  startingMoney: number;
  rentMultiplier: number;
  jailBailCost: number;
  maxTurns: number;
  aiDifficulty: 'easy' | 'medium' | 'hard';
  enableUndoVoting: boolean;
  maxPlayersPerRoom: number;
}

export interface Trade {
  id: string;
  from: Player;
  to: Player;
  fromItems: { properties: Property[]; cash: number };
  toItems: { properties: Property[]; cash: number };
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled';
  fairnessScore?: number;
  createdAt: Date;
  expiresAt: Date;
}
