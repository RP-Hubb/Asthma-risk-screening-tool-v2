import pandas as pd
import xgboost as xgb
from ml.prediction import get_model

_model = get_model()
_booster = _model.get_booster()


def get_shap_explanation(features_df: pd.DataFrame) -> dict:
    # XGBoost computes exact SHAP values natively (this is the same
    # computation shap.TreeExplainer performs for XGBoost models under
    # the hood), so we call it directly and avoid the shap/numba/llvmlite
    # dependency chain entirely.
    dmatrix = xgb.DMatrix(features_df)
    raw_contribs = _booster.predict(dmatrix, pred_contribs=True)[0]

    raw_features = features_df.columns.tolist()
    feature_contribs = raw_contribs[:-1]  # last column is the bias/expected-value term
    expected_val = float(raw_contribs[-1])

    contributions = []
    for i, feature in enumerate(raw_features):
        value = float(feature_contribs[i])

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
