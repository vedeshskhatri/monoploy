# 🎲 Monopoly Online - Premium Multiplayer Board Game

A production-ready, modern multiplayer Monopoly-style board game built with Next.js, Express, Socket.io, and MongoDB. Features advanced gameplay mechanics, real-time trading, AI players, and a beautiful glassmorphism UI.

## 🌟 Key Features

### Multiplayer & Social
- **Real-time multiplayer** (2-8 players + spectators) via WebSocket
- **Room-based system** with shareable invite links (no login required)
- **Lobby system** with player avatars and ready/unready status
- **Host controls** (kick players, change rules, start game)

### Gameplay
- **Monopoly rules** with configurable settings
- **Property management** (buy, rent, upgrade)
- **Jail system** and special cards
- **Turn-based dice rolling** (server-authoritative)
- **Configurable rent multipliers** and starting money
- **Bankruptcy tracking**

### Advanced Features
- **Real-time trading** with drag-and-drop UI and fairness indicators
- **Trade negotiation** with chat popups
- **Limited undo system** with vote-based confirmation
- **Event modifiers** (double rent rounds, tax holidays)
- **Custom player tokens** and skins
- **Analytics dashboard** with net worth graphs over time
- **Optional AI players** with different personalities
- **In-game chat** with emoji reactions
- **Turn timer** with auto-play fallback
- **Smart notifications** for important events

### UI/UX
- **Glassmorphism + Neumorphism hybrid** design
- **Smooth animations** (Framer Motion, CSS transitions)
- **Dark/light mode** toggle
- **Fully responsive** (mobile + desktop)
- **Animated dice rolls** and token movements
- **Micro-interactions** and hover effects

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Socket.io-client** - Real-time communication
- **Zustand** - State management

### Backend
- **Express.js** - Web framework
- **Node.js 18+** - Runtime
- **Socket.io** - WebSocket library
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication

## 📦 Project Structure

```
monopoly-online/
├── frontend/               # Next.js React app
│   ├── app/               # Pages & layout
│   ├── components/        # React components
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities
│   ├── store/             # Zustand state
│   └── styles/            # Global styles
├── backend/               # Express API & Socket.io
│   ├── src/
│   │   ├── api/           # REST endpoints
│   │   ├── socket/        # Socket.io handlers
│   │   ├── models/        # MongoDB schemas
│   │   ├── services/      # Business logic
│   │   ├── middleware/    # Express middleware
│   │   ├── utils/         # Helpers
│   │   └── index.js       # Entry point
│   └── package.json
├── shared/                # Shared types & constants
│   ├── types/
│   └── constants/
└── package.json           # Root monorepo config
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Configure environment:**
```bash
cp .env.example .env.local
```

3. **Update `.env.local` with your settings:**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
MONGODB_URI=mongodb://localhost:27017/monopoly-online
JWT_SECRET=your-secret-key
```

### Development

**Start both frontend and backend:**
```bash
npm run dev
```

This runs:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

**Individual development:**
```bash
cd frontend && npm run dev    # Frontend only
cd backend && npm run dev     # Backend only
```

### Docker

**Build and run with Docker Compose:**
```bash
docker-compose up --build
```

Access at http://localhost:3000

## 🎮 Game Flow

1. **Create/Join Room** - Generate invite link or join via code
2. **Lobby** - Wait for players, avatar selection, ready status
3. **Game Start** - Turn order determined
4. **Turn** - Roll dice, move, perform actions
5. **Trading** - Negotiate and trade with other players
6. **Bankruptcy** - Player eliminated when bankrupt
7. **Win** - Last player standing wins

## 📊 API Reference

### REST Endpoints
- `POST /api/rooms` - Create room
- `GET /api/rooms/:roomId` - Get room details
- `DELETE /api/rooms/:roomId` - Delete room
- `POST /api/games` - Start game
- `GET /api/analytics/:playerId` - Get player stats

### Socket Events
- `join-room` - Join game room
- `player-ready` - Mark as ready
- `roll-dice` - Request dice roll
- `move-token` - Move token
- `trade-request` - Initiate trade
- `game-state-update` - Sync game state
- `player-eliminated` - Player bankruptcy

## 🔓 Authentication

- **Optional login** - Users can play as guests
- **Room-level access** - Shareable invite links
- **Host permissions** - Only host can modify room settings

## 📈 Performance Optimizations

- Server-side state validation (no client-side cheating)
- WebSocket connection pooling
- Efficient state synchronization
- Optimized animations with GPU acceleration
- Lazy loading of components
- MongoDB indexing for fast queries

## 🧪 Testing

```bash
npm run test
```

## 🐛 Known Issues & TODOs

- [ ] Mobile touch controls for dice
- [ ] Sound effects and music
- [ ] Seasonal themes
- [ ] Tournament mode
- [ ] Leaderboard system
- [ ] OAuth social login

## 📝 License

MIT

## 👥 Contributing

Contributions welcome! Please follow the code style and test your changes.

---

**Built with ❤️ as a premium multiplayer gaming experience**
