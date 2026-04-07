# Multiplayer Monopoly Game - Development Instructions

## Project Overview
Premium full-stack multiplayer Monopoly-style board game with advanced features:
- Real-time WebSocket multiplayer (2-8 players + spectators)
- Room-based system with shareable invite links
- Advanced trading system with negotiation UI
- Analytics dashboard with net worth tracking
- AI players with different personalities
- Modern glassmorphism UI with Framer Motion animations
- Turn-based gameplay with configurable rules

## Tech Stack
- **Frontend:** Next.js 14, React 18, Framer Motion, Tailwind CSS
- **Backend:** Express.js, Node.js, Socket.io
- **Database:** MongoDB
- **State Management:** Zustand
- **Deployment:** Docker, Vercel-ready

## Development Guidelines
- Modular architecture (game logic, UI, network layers separated)
- Server-authoritative for critical game state
- Responsive design (mobile + desktop)
- Dark/light mode support
- Clean, maintainable code with proper error handling
- Performance optimized for smooth UX

## Unique Features
- Room-based lobby with invite links
- Real-time trading with drag-and-drop UI
- Limited undo system with voting
- Player analytics dashboard
- Optional AI players
- In-game chat with emoji reactions
- Custom player tokens/skins
- Event modifiers (double rent, tax holidays)
- Turn timer with auto-play
- Smart notifications
