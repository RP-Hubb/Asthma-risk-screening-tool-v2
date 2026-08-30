import xgboost as xgb
import numpy as np

# Load booster
booster = xgb.Booster()
booster.load_model("api/xgboost_model.json")

# Create a dummy input (matching the number of features, which is 21 according to preprocessing)
dummy_input = np.zeros((1, 21))
dmatrix = xgb.DMatrix(dummy_input)

# Get prediction and SHAP values natively
preds = booster.predict(dmatrix)
shap_contribs = booster.predict(dmatrix, pred_contribs=True)

print("Preds:", preds)
print("SHAP Contribs shape:", shap_contribs.shape)
print("SHAP Contribs:", shap_contribs)
