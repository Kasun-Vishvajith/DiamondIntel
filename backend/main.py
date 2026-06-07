print(">>> [BOOT] Diamond Intel API script starting up...", flush=True)

import os
import json
import math
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
from contextlib import asynccontextmanager
import asyncio
import time

# Paths
MODELS_DIR = r"C:\Users\kasun\Music\DiamondIntel\models"
ADVANCED_MODEL_PATH = os.path.join(MODELS_DIR, "DiamondIntel_CatBoost_FULL.joblib")
NORMAL_MODEL_PATH = os.path.join(MODELS_DIR, "DiamondIntel_CatBoost_REDUCED.joblib")
META_PATH = os.path.join(MODELS_DIR, "DiamondIntel_ModelMeta.json")

# Globals
advanced_model = None
normal_model = None
meta_data = {}
loading_status = {
    "advanced": "pending",
    "normal": "pending",
    "meta": "pending"
}

def print_progress_bar(iteration, total, prefix='', suffix='', length=50, fill='█'):
    """Simple text-based progress bar for console."""
    percent = ("{0:.1f}").format(100 * (iteration / float(total)))
    filledLength = int(length * iteration // total)
    bar = fill * filledLength + '-' * (length - filledLength)
    print(f'\r{prefix} |{bar}| {percent}% {suffix}', end='\r', flush=True)
    if iteration == total:
        print()

async def load_models_bg():
    global advanced_model, normal_model, meta_data, loading_status
    print("\n>>> [SYSTEM] Starting Background Model Engine...", flush=True)

    try:
        # Load Advanced Model (Smallest - ~15MB)
        loading_status["advanced"] = "loading"
        print(">>> [ENGINE] 1/2: Initializing Advanced Inference (15.8 MB)", flush=True)
        for i in range(1, 6):
            print_progress_bar(i, 10, prefix='Advanced Model', suffix='Allocating...', length=30)
            await asyncio.sleep(0.1)
        
        advanced_model = joblib.load(ADVANCED_MODEL_PATH)
        for i in range(6, 11):
            print_progress_bar(i, 10, prefix='Advanced Model', suffix='Ready!      ', length=30)
            await asyncio.sleep(0.05)
        
        loading_status["advanced"] = "ready"
        print(">>> [STATUS] Advanced Inference is ONLINE and ready for requests.", flush=True)

        # Load Normal Model (Largest - ~60MB)
        loading_status["normal"] = "loading"
        print("\n>>> [ENGINE] 2/2/ Reading Normal Inference (59.8 MB) - Please stay tuned...", flush=True)
        for i in range(1, 5):
            print_progress_bar(i, 10, prefix='Normal Model  ', suffix='Reading File...', length=30)
            await asyncio.sleep(0.4)
        
        normal_model = joblib.load(NORMAL_MODEL_PATH)
        for i in range(5, 11):
            print_progress_bar(i, 10, prefix='Normal Model  ', suffix='Calibrating... ', length=30)
            await asyncio.sleep(0.2)
        
        loading_status["normal"] = "ready"
        print(">>> [STATUS] Normal Inference is ONLINE. Total capacity reached.", flush=True)

        # Metadata
        if os.path.exists(META_PATH):
            with open(META_PATH, 'r') as f:
                meta_data = json.load(f)
            loading_status["meta"] = "ready"
            print(">>> [STATUS] Knowledge metadata synchronized.", flush=True)
        else:
            loading_status["meta"] = "failed"
            print(f">>> [WARNING] Metadata file not found: {META_PATH}", flush=True)
            
    except Exception as e:
        print(f">>> [CRITICAL ERROR] Failed during background model loading: {e}", flush=True)
        loading_status["advanced"] = "failed"
        loading_status["normal"] = "failed"
        loading_status["meta"] = "failed"

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start models in background task so server can start immediately
    asyncio.create_task(load_models_bg())
    print(">>> [SYSTEM] Server is now ACTIVE and accepting requests.", flush=True)
    yield
    print(">>> [SYSTEM] Server shutting down...", flush=True)

app = FastAPI(title="Diamond Intel API", lifespan=lifespan)

origins = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://192.168.56.1:3000",
    "http://192.168.56.1:3001"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request
class PredictionInputs(BaseModel):
    Type: str
    Carat: float
    X: float
    Y: float
    Z: float
    Clarity: str
    Color: str
    Cut: str | None = None
    Table: float | None = None
    Depth: float | None = None

class PredictionRequest(BaseModel):
    model_type: str = "normal"  # "normal" or "advanced"
    mode: str = "buyer"         # "buyer" or "seller"
    interval: int = 95          # 90 or 95
    inputs: PredictionInputs

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.get("/status")
def get_system_status():
    return {
        "models": loading_status,
        "is_ready": any(v == "ready" for v in loading_status.values())
    }

@app.get("/meta")
def get_meta():
    allowed_types = ["Diamond", "Cubic Zirconia"]
    # Provide defaults if metadata is missing
    categorical = meta_data.get("categorical", {})
    cut_cats = categorical.get("Cut", ["Fair", "Good", "Very Good", "Premium", "Ideal"])
    color_cats = categorical.get("Color", ["D", "E", "F", "G", "H", "I", "J"])
    clarity_cats = categorical.get("Clarity", ["I1", "SI2", "SI1", "VS2", "VS1", "VVS2", "VVS1", "IF"])
    
    return {
        "supported_models": ["normal", "advanced"],
        "status": loading_status,
        "fields": {
            "normal": ["Type", "X", "Y", "Z", "Carat", "Clarity", "Color"],
            "advanced": ["Type", "X", "Y", "Z", "Carat", "Clarity", "Color", "Cut", "Table", "Depth"]
        },
        "allowed_values": {
            "Type": allowed_types,
            "Cut": cut_cats,
            "Color": color_cats,
            "Clarity": clarity_cats
        },
        "pi_log_deltas": {
            "normal": {
                "90": 0.11965257880065706,
                "95": 0.15735239241968643
            },
            "advanced": {
                "90": 0.10451625873206337,
                "95": 0.1414864897466198
            }
        }
    }

@app.post("/predict")
def predict(req: PredictionRequest):
    # Check if requested model is loaded
    if req.model_type == "advanced" and advanced_model is None:
        raise HTTPException(status_code=503, detail="Advanced model is still loading. Please try again in a few seconds.")
    if req.model_type == "normal" and normal_model is None:
        raise HTTPException(status_code=503, detail="Normal model is still loading. This model is large (~60MB), please wait.")

    # Validation / Warnings
    # Check for non-positive values (Carat, X, Y, Z are mandatory)
    if req.inputs.Carat <= 0 or req.inputs.X <= 0 or req.inputs.Y <= 0 or req.inputs.Z <= 0:
        raise HTTPException(status_code=400, detail="NEGATIVE VALUE ADDED: Please make sure all values (Carat, X, Y, Z) are strictly positive.")
    
    # Check Table and Depth if they are provided (for advanced model)
    if req.model_type == "advanced":
        if (req.inputs.Table is not None and req.inputs.Table <= 0) or \
           (req.inputs.Depth is not None and req.inputs.Depth <= 0):
            raise HTTPException(status_code=400, detail="NEGATIVE VALUE ADDED: Table and Depth must be strictly positive.")

    warnings = []
        
    # Range validation (Warnings only, does not stop prediction)
    training_ranges = {
        "Carat": (0.2, 5.01),
        "Depth": (43.0, 79.0),
        "Table": (43.0, 95.0),
        "X": (3.73, 10.74),
        "Y": (3.68, 58.9),
        "Z": (1.07, 31.8)
    }
    
    out_of_range_found = False
    
    # Check core fields
    for field in ["Carat", "X", "Y", "Z"]:
        val = getattr(req.inputs, field)
        low, high = training_ranges[field]
        if val < low or val > high:
            out_of_range_found = True
            break
            
    # Check advanced fields if applicable
    if not out_of_range_found and req.model_type == "advanced":
        if req.inputs.Depth is not None:
            low, high = training_ranges["Depth"]
            if req.inputs.Depth < low or req.inputs.Depth > high:
                out_of_range_found = True
        if not out_of_range_found and req.inputs.Table is not None:
            low, high = training_ranges["Table"]
            if req.inputs.Table < low or req.inputs.Table > high:
                out_of_range_found = True

    if out_of_range_found:
        warnings.append({
            "code": "OUT_OF_RANGE", 
            "message": "This exceeds the limit of the model prediction. Validity may be different from the reality."
        })

    df_dict = {
        "Type": [req.inputs.Type],
        "X": [req.inputs.X],
        "Y": [req.inputs.Y],
        "Z": [req.inputs.Z],
        "Carat": [req.inputs.Carat],
        "Clarity": [req.inputs.Clarity],
        "Color": [req.inputs.Color]
    }

    if req.model_type == "advanced":
        if req.inputs.Cut is None or req.inputs.Table is None or req.inputs.Depth is None:
            raise HTTPException(status_code=400, detail="Advanced model requires Cut, Table, and Depth.")
        df_dict["Cut"] = [req.inputs.Cut]
        df_dict["Table"] = [req.inputs.Table]
        df_dict["Depth"] = [req.inputs.Depth]
        features = ["Type", "X", "Y", "Z", "Carat", "Clarity", "Color", "Cut", "Table", "Depth"]
        model = advanced_model
        delta = 0.10451625873206337 if req.interval == 90 else 0.1414864897466198
    else:
        features = ["Type", "X", "Y", "Z", "Carat", "Clarity", "Color"]
        model = normal_model
        delta = 0.11965257880065706 if req.interval == 90 else 0.15735239241968643

    df = pd.DataFrame(df_dict)
    
    try:
        log_price = float(model.predict(df)[0])
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    log_low = log_price - delta
    log_high = log_price + delta

    price_mid = math.exp(log_price)
    price_low = math.exp(log_low)
    price_high = math.exp(log_high)

    return {
        "model_type": req.model_type,
        "interval": req.interval,
        "log_price": round(log_price, 4),
        "log_low": round(log_low, 4),
        "log_high": round(log_high, 4),
        "price_mid": round(price_mid, 2),
        "price_low": round(price_low, 2),
        "price_high": round(price_high, 2),
        "warnings": warnings,
        "used_features": features
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
