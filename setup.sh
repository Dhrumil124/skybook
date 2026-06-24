#!/bin/bash

echo "============================================"
echo "  SkyBook - Smart Flight Booking System"
echo "  Auto Setup Script (Linux/Mac)"
echo "============================================"
echo

echo "[1/4] Installing Server dependencies..."
cd server && npm install
if [ $? -ne 0 ]; then
  echo "ERROR: Server npm install failed!"
  exit 1
fi
echo "✅ Server dependencies installed!"
echo

echo "[2/4] Installing Client dependencies..."
cd ../client && npm install
if [ $? -ne 0 ]; then
  echo "ERROR: Client npm install failed!"
  exit 1
fi
echo "✅ Client dependencies installed!"
echo

cd ..

echo "[3/4] Seeding database with sample data..."
echo "(Make sure MongoDB is running at mongodb://localhost:27017)"
read -p "Seed database now? (y/n): " seed
if [ "$seed" == "y" ]; then
  cd server && npm run seed
  cd ..
  echo "✅ Database seeded!"
fi

echo
echo "============================================"
echo "  Setup Complete! 🎉"
echo "============================================"
echo
echo "To start the application, open TWO terminals:"
echo
echo "  Terminal 1 (Backend):"
echo "    cd server && npm run dev"
echo "    → Runs on http://localhost:5000"
echo
echo "  Terminal 2 (Frontend):"
echo "    cd client && npm start"
echo "    → Opens http://localhost:3000"
echo
echo "Demo Credentials:"
echo "  👨‍💼 Admin: admin@skybook.com / admin123"
echo "  👤 User:  user@skybook.com  / user123"
echo
