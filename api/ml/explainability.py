import xgboost as xgb
from ml.prediction import get_model
from ml.preprocessing import MODEL as feature_names

_model = get_model()

def get_shap_explanation(features_list: list[float]) -> dict:
    dmatrix = xgb.DMatrix([features_list], feature_names=feature_names)
    
    # Calculate SHAP values natively with XGBoost
    contribs = _model.predict(dmatrix, pred_contribs=True)
    
    # The output is of shape (n_samples, n_features + 1)
    # The last element is the expected value (base score)
    vals = contribs[0]
    
    expected_val = float(vals[-1])
    feature_vals = vals[:-1]
    
    contributions = []
    for i, feature in enumerate(feature_names):
        value = float(feature_vals[i])
        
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
        
    return {
        "expected_value": expected_val,
        "contributions": contributions
    }
