from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/predict")
def predict(data: dict):
    return {
        "price_mid": 1234.56,
        "price_low": 1000.0,
        "price_high": 1500.0,
        "warnings": [{"message": "DUMMY MODE"}],
        "log_price": 7.118,
        "log_low": 6.9,
        "log_high": 7.3,
        "model_type": "dummy",
        "interval": 95,
        "used_features": []
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)
