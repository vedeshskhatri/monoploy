# Backend - Express.js Server

Node.js Express server for the Multiplayer Monopoly game with real-time Socket.io support.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Runs on http://localhost:3001

## Build

```bash
npm run build
npm start
```

## Project Structure

- `/src/api` - REST API routes
- `/src/models` - MongoDB schemas
- `/src/services` - Business logic
- `/src/socket` - Socket.io event handlers
- `/src/middleware` - Express middleware
- `/src/utils` - Helper functions
- `/src/index.ts` - Server entry point

## Database

MongoDB connection required. Set `MONGODB_URI` in .env

## Key Technologies

- **Express.js** - Web framework
- **Socket.io** - Real-time communication
- **MongoDB** - Database
- **Mongoose** - ODM
- **TypeScript** - Type safety
