@echo off
echo Setting up College Resource Hub...

echo Installing backend dependencies...
cd backend
npm install
cd ..

echo Installing frontend dependencies...
cd frontend
npm install
cd ..

echo Setup complete!
echo.
echo To start the application:
echo 1. Start backend: cd backend && npm run dev
echo 2. Start frontend: cd frontend && npm start
echo.
echo Don't forget to:
echo 1. Set up MongoDB
echo 2. Copy .env.example to .env and configure
pause