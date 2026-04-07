# QUICKSTART.md - Monopoly Online Setup Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
bash setup.sh
```

Or manually:
```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and update:

```bash
# MongoDB
MONGODB_URI=mongodb://localhost:27017/monopoly-online

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001

# Backend
PORT=3001
JWT_SECRET=your-super-secret-key-change-in-production
```

### 3. Start Development

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:3001
```

**Or run both together:**
```bash
npm run dev
```

### 4. Start Playing! 🎲

1. Go to http://localhost:3000
2. Click "Create Game" or "Join Game"
3. Share the room code with friends
4. Play!

## 🐳 Docker Setup

```bash
# Build and start with Docker Compose
docker-compose up --build

# Access at http://localhost:3000
```

## 📁 Project Structure

```
monopoly-online/
├── frontend/          # Next.js React app
├── backend/           # Express Node.js server
├── shared/            # Shared types & constants
├── .github/           # Development instructions
└── docker-compose.yml # Container orchestration
```

## 🛠 Development Commands

```bash
npm run dev      # Start frontend + backend
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run ESLint
npm run test     # Run tests
```

## 🔗 Important URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api
- **MongoDB:** mongodb://localhost:27017

## 📚 Key Features Implemented

✅ Real-time multiplayer with Socket.io  
✅ Room creation with invite codes  
✅ Game logic engine (buy, rent, properties)  
✅ Advanced trading system  
✅ Beautiful glassmorphism UI  
✅ State management with Zustand  
✅ TypeScript for type safety  
✅ Docker & deployment ready  

## 🚧 Next Steps (Optional)

1. **AI Players** - Implement bot strategies
2. **Analytics** - Build net worth graphs
3. **Chat System** - In-game messaging
4. **Custom Tokens** - Player skins
5. **Sound/Music** - Audio effects

## 🐛 Common Issues

**Port Already in Use:**
```bash
# Find process using port 3001
lsof -i :3001
kill -9 <PID>
```

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or update `MONGODB_URI` to your cloud database

**Socket.io Connection Failed:**
- Check that backend is running on port 3001
- Verify `NEXT_PUBLIC_WS_URL` matches backend URL

## 📖 Documentation

- [README.md](./README.md) - Project overview
- [frontend/README.md](./frontend/README.md) - Frontend guide
- [backend/README.md](./backend/README.md) - Backend guide

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Express.js Guide](https://expressjs.com/)
- [Socket.io Tutorial](https://socket.io/docs/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)

Happy gaming! 🎲✨
