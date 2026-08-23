import shap
import pandas as pd
import numpy as np
from ml.prediction import get_model

_model = get_model()
_explainer = shap.TreeExplainer(_model)

def get_shap_explanation(features_df: pd.DataFrame) -> dict:
    shap_values = _explainer.shap_values(features_df)
    
    # XGBoost binary classification SHAP values format handling
    vals = shap_values[0] if isinstance(shap_values, list) else shap_values[0]
    
    raw_features = features_df.columns.tolist()
    
    contributions = []
    for i, feature in enumerate(raw_features):
        value = float(vals[i])
        
        label = feature
        if label.startswith("Race_"):
            label = "Race: " + label.replace("Race_", "")
        elif label.startswith("Diabetic_"):
            label = "Diabetic: " + label.replace("Diabetic_", "")
        
        contributions.append({
            "feature": label,
            "raw_feature": feature,
            "value": value
        })
        
    expected_val = _explainer.expected_value
    if isinstance(expected_val, (list, tuple, np.ndarray)):
        expected_val = expected_val[0]
        
    return {
        "expected_value": float(expected_val),
        "contributions": contributions
    }
