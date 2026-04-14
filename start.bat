@echo off
REM Quick start script for Resume Analyzer (Windows)

echo.
echo ========================================
echo   Resume Analyzer - Quick Start
echo ========================================
echo.

REM Check if running from correct directory
if not exist "client" (
    echo Error: Please run this script from the project root directory
    exit /b 1
)

REM Start the backend server
echo [1/3] Starting backend server on port 5000...
cd server
start "Resume Analyzer - Backend" cmd /k npm run dev
cd ..

REM Wait a moment for server to start
timeout /t 3 /nobreak

REM Start the frontend dev server
echo [2/3] Starting frontend dev server on port 5173+...
cd client
start "Resume Analyzer - Frontend" cmd /k npm run dev
cd ..

echo.
echo ========================================
echo   ✅ Both servers are starting!
echo ========================================
echo.
echo 🌐 Frontend:  http://localhost:5173
echo 📦 Backend:   http://localhost:5000
echo.
echo Close the terminal windows to stop the servers
echo.
pause
