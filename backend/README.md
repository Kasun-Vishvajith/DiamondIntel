# Diamond Intel Backend

This is the FastAPI backend for predicting diamond prices via CatBoost models.

## Setup Instructions (Windows)

1. Open a terminal in this directory.
2. Initialize virtualenv if not done:
   ```bash
   python -m venv venv
   ```
3. Activate the virtual environment:
   ```bash
   .\venv\Scripts\activate
   ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the server:
   ```bash
   run.bat
   ```
   Or explicitly: `python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload`

## Models
Models are loaded from `C:\Users\kasun\Music\DiamondIntel\models\`. Make sure the paths exist!
