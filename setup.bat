@echo off
echo ============================================
echo   SkyBook - Smart Flight Booking System
echo   Auto Setup Script (Windows)
echo ============================================
echo.

echo [1/4] Installing Server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Server npm install failed!
    pause
    exit /b 1
)
echo Server dependencies installed!
echo.

echo [2/4] Installing Client dependencies...
cd ../client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Client npm install failed!
    pause
    exit /b 1
)
echo Client dependencies installed!
echo.

cd ..

echo [3/4] Setup complete!
echo.
echo ============================================
echo  IMPORTANT: Make sure MongoDB is running!
echo  Default URI: mongodb://localhost:27017/skybook
echo ============================================
echo.
echo [4/4] To seed the database with sample data:
echo   cd server ^&^& npm run seed
echo.
echo To start the application:
echo   Terminal 1: cd server ^&^& npm run dev
echo   Terminal 2: cd client ^&^& npm start
echo.
echo Demo Credentials:
echo   Admin: admin@skybook.com / admin123
echo   User:  user@skybook.com  / user123
echo.
pause
