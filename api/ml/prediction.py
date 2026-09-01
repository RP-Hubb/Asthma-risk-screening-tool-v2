import os
import xgboost as xgb

MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "xgboost_model.json")
if not os.path.exists(MODEL_PATH):
    raise RuntimeError(f"Saved XGBoost model not found at {MODEL_PATH}")

_model = xgb.Booster()
_model.load_model(MODEL_PATH)

def get_model():
    return _model

def predict_asthma_probability(features_list: list[float]) -> float:
    from ml.preprocessing import MODEL as feature_names
    dmatrix = xgb.DMatrix([features_list], feature_names=feature_names)
    
    proba = _model.predict(dmatrix)
    return float(proba[0])
