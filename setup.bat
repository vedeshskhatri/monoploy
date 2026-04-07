@echo off
REM Install dependencies for all workspaces
echo 📦 Installing dependencies...
call npm install

REM Setup environment files
echo ⚙️ Setting up environment...
if not exist .env.local (
  copy .env.example .env.local
  echo ✅ Created .env.local - please update with your settings
)

echo.
echo ✅ Setup complete!
echo.
echo 📖 Quick Start:
echo   npm run dev    - Start frontend and backend
echo   npm run build  - Build for production
echo   npm run test   - Run tests
echo.
echo 🚀 Good luck!
