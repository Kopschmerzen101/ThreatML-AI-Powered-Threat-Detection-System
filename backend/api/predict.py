# backend/api/predict.py

from fastapi import APIRouter
from pydantic import BaseModel
from utils.inference import predict_threat

router = APIRouter()

class Features(BaseModel):
    feature1: float
    feature2: float
    feature3: float
    feature4: float

@router.post("/predict")
def predict(features: Features):
    values = [
        features.feature1,
        features.feature2,
        features.feature3,
        features.feature4,
    ]
    result = predict_threat(values)
    return {"prediction": result}

