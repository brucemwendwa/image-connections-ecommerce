#!/bin/bash

# Image Connections - Quick Start Script
# This script sets up and runs both backend and frontend in development mode

set -e  # Exit on error

echo "🚀 Image Connections - Quick Start"
echo "===================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    echo "Please install Node.js v18 or higher from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node --version) is installed${NC}"

# Check if MongoDB is running (optional check)
# You can comment this out if using MongoDB Atlas
echo ""
echo -e "${YELLOW}📝 MongoDB Setup${NC}"
echo "Make sure MongoDB is running:"
echo "  - Local: mongod"
echo "  - Docker: docker run -d -p 27017:27017 mongo:latest"
echo "  - Atlas: Use connection string from MongoDB Cloud"
echo ""
read -p "Is MongoDB running? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Please start MongoDB before continuing."
    exit 1
fi

# Install backend dependencies
echo ""
echo -e "${YELLOW}📦 Installing backend dependencies...${NC}"
cd backend
npm install > /dev/null 2>&1
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Seed database
echo ""
echo -e "${YELLOW}🌱 Seeding database with test data...${NC}"
npm run seed > /dev/null 2>&1
echo -e "${GREEN}✓ Database seeded${NC}"
echo "  Admin: admin@imageconnections.com / 123456"
echo "  User:  test@example.com / 123456"

# Install frontend dependencies
echo ""
echo -e "${YELLOW}📦 Installing frontend dependencies...${NC}"
cd ../frontend
npm install > /dev/null 2>&1
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"

# Start backend in background
echo ""
echo -e "${YELLOW}🔧 Starting backend server...${NC}"
cd ../backend
npm run dev &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"
echo "  API: http://localhost:5000/api"

# Wait for backend to start
sleep 3

# Start frontend
echo ""
echo -e "${YELLOW}🎨 Starting frontend dev server...${NC}"
cd ../frontend
echo -e "${GREEN}✓ Frontend started${NC}"

echo ""
echo -e "${GREEN}✨ Application is running!${NC}"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:5000"
echo ""
echo "📖 Documentation:"
echo "  - Setup Guide: docs/SETUP.md"
echo "  - API Docs:    docs/API.md"
echo ""
echo "🧪 Test Accounts:"
echo "  Admin: admin@imageconnections.com / 123456"
echo "  User:  test@example.com / 123456"
echo ""
echo "💳 Stripe Test Card: 4242 4242 4242 4242 (any future date, any CVC)"
echo ""
echo "Press Ctrl+C to stop the servers"

# Start frontend in foreground (will run npm run dev here)
npm run dev
