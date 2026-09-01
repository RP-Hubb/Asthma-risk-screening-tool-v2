from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ml.schema import AsthmaRiskInput
from ml.preprocessing import preprocess_for_xgboost
from ml.prediction import predict_asthma_probability
from ml.explainability import get_shap_explanation
import json
import os

app = FastAPI(title="Asthma Risk Screening Tool API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Or put your Vercel URL here for security
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict")
def predict(payload: AsthmaRiskInput):
    try:
        data_dict = payload.model_dump()
        # 1. Preprocess
        df_features = preprocess_for_xgboost(data_dict)
        
        # 2. Predict Probability
        probability = predict_asthma_probability(df_features)
        
        # 3. SHAP Explanation
        explanation = get_shap_explanation(df_features)
        
        return {
            "status": "success",
            "probability": probability,
            "explanation": explanation
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="An error occurred during prediction.")

@app.get("/models/comparison")
def get_model_comparison():
    path = os.path.join(os.path.dirname(__file__), "model_results.json")
    try:
        with open(path, "r") as f:
            return json.load(f)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Could not load model comparison data.")
