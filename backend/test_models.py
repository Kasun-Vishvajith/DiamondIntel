import os
import joblib
import pandas as pd
import numpy as np

MODELS_DIR = r"C:\Users\kasun\Music\DiamondIntel\models"
ADVANCED_MODEL_PATH = os.path.join(MODELS_DIR, "DiamondIntel_CatBoost_FULL.joblib")
NORMAL_MODEL_PATH = os.path.join(MODELS_DIR, "DiamondIntel_CatBoost_REDUCED.joblib")

def test_load():
    print("Testing model loading...")
    try:
        print(f"Loading Advanced: {ADVANCED_MODEL_PATH}")
        adv = joblib.load(ADVANCED_MODEL_PATH)
        print("Advanced loaded.")
        
        print(f"Loading Normal: {NORMAL_MODEL_PATH}")
        norm = joblib.load(NORMAL_MODEL_PATH)
        print("Normal loaded.")
        
        # Test prediction dummy
        data = {
            "Type": ["Diamond"],
            "X": [6.0],
            "Y": [6.0],
            "Z": [3.7],
            "Carat": [1.0],
            "Clarity": ["VS2"],
            "Color": ["G"]
        }
        df = pd.DataFrame(data)
        res = norm.predict(df)
        print(f"Normal Predict Test Result: {res}")
        
    except Exception as e:
        print(f"FAIL: {e}")

if __name__ == "__main__":
    test_load()
