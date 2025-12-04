@echo off
echo 🚀 Setting up AI Analytics Dashboard...

:: Backend setup
echo 📦 Setting up backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
cd ..

:: Frontend setup
echo 📦 Setting up frontend...
cd frontend
call npm install
cd ..

echo ✅ Setup complete!
echo.
echo To start the project:
echo 1. Open Terminal 1: cd backend ^&^& venv\Scripts\activate ^&^& uvicorn app.main:app --reload
echo 2. Open Terminal 2: cd frontend ^&^& npm run dev
pause