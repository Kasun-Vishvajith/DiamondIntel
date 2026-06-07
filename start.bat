@echo off
echo Starting Diamond Intel Project...

echo [1] Starting FastAPI Backend on port 8000
start cmd /k "cd backend && call run.bat"

echo [2] Starting Next.js Frontend on port 3000
start cmd /k "cd frontend && npm run dev"

echo Both services are starting up!
echo Backend: http://localhost:8000/health
echo Frontend: http://localhost:3000
