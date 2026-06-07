import joblib
import os
import json

ADVANCED_MODEL_PATH = r"C:\Users\kasun\Music\DiamondIntel\models\DiamondIntel_CatBoost_FULL.joblib"
NORMAL_MODEL_PATH = r"C:\Users\kasun\Music\DiamondIntel\models\DiamondIntel_CatBoost_REDUCED.joblib"

print("Checking models...")
try:
    print(f"Loading {ADVANCED_MODEL_PATH}...")
    m = joblib.load(ADVANCED_MODEL_PATH)
    print("Advanced model loaded OK.")
except Exception as e:
    print(f"FAIL Advanced model: {e}")

try:
    print(f"Loading {NORMAL_MODEL_PATH}...")
    m = joblib.load(NORMAL_MODEL_PATH)
    print("Normal model loaded OK.")
except Exception as e:
    print(f"FAIL Normal model: {e}")
