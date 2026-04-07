#!/bin/bash

# Install dependencies for all workspaces
echo "📦 Installing dependencies..."
npm install

# Setup environment files
echo "⚙️ Setting up environment..."
if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "✅ Created .env.local - please update with your settings"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📖 Quick Start:"
echo "  npm run dev    - Start frontend and backend"
echo "  npm run build  - Build for production"
echo "  npm run test   - Run tests"
echo ""
echo "🚀 Good luck!"
