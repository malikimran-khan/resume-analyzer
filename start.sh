#!/bin/bash
# Quick start script for Resume Analyzer

echo "🚀 Starting Resume Analyzer..."
echo ""

# Start server
echo "📦 Starting backend server..."
cd server
npm run dev &
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

# Start client
echo "🎨 Starting frontend dev server..."
cd ../client
npm run dev &
CLIENT_PID=$!

echo ""
echo "✅ Both servers are running!"
echo ""
echo "Frontend: http://localhost:5173 (or next available port)"
echo "Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for interrupt
trap "kill $SERVER_PID $CLIENT_PID" EXIT

wait
