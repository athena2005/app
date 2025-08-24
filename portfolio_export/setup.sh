#!/bin/bash

echo "🚀 Setting up Mareddy Madhav's Portfolio Website"
echo "=============================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if MongoDB is running (optional)
echo "📋 Checking prerequisites..."

# Create environment files from examples
echo "🔧 Setting up environment files..."
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

echo "✅ Environment files created (frontend/.env and backend/.env)"
echo "📝 Please update the environment variables in these files as needed."

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
if command -v yarn &> /dev/null; then
    yarn install
else
    npm install
fi
cd ..

# Install backend dependencies
echo "🐍 Installing backend dependencies..."
cd backend
pip3 install -r requirements.txt
cd ..

echo "✅ Setup completed successfully!"
echo ""
echo "🚀 To start the application:"
echo ""
echo "1. Start MongoDB (if not using Docker):"
echo "   mongod"
echo ""
echo "2. Start the backend API:"
echo "   cd backend"
echo "   python3 server.py"
echo ""
echo "3. Start the frontend (in another terminal):"
echo "   cd frontend"
echo "   yarn start  # or npm start"
echo ""
echo "🐳 Or use Docker Compose:"
echo "   docker-compose up"
echo ""
echo "🌐 Your portfolio will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8001"
echo ""
echo "📚 Check README.md for detailed documentation."