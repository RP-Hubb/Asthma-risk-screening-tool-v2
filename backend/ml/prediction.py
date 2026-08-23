import os
import joblib
import pandas as pd

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "xgboost_model.pkl")
if not os.path.exists(MODEL_PATH):
    raise RuntimeError(f"Saved XGBoost model not found at {MODEL_PATH}")

_model = joblib.load(MODEL_PATH)

def get_model():
    return _model

def predict_asthma_probability(features_df: pd.DataFrame) -> float:
    # Model returns shape (n_samples, n_classes). Class 1 is 'Yes'.
    proba = _model.predict_proba(features_df)[0, 1]
    return float(proba)
