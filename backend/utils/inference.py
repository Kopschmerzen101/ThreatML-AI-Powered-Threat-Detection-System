# backend/utils/inference.py

import joblib
import numpy as np

MODEL_PATH = "models/dummy_model.joblib"

# Load the model once
model = joblib.load(MODEL_PATH)

def predict_threat(features: list) -> int:
    data = np.array([features])
    prediction = model.predict(data)[0]
    return int(prediction)
