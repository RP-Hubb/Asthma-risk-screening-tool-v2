import joblib

try:
    model = joblib.load("api/xgboost_model.pkl")
    print(type(model))
    
    # Try to extract the Booster
    if hasattr(model, "get_booster"):
        booster = model.get_booster()
        booster.save_model("api/xgboost_model.json")
        print("Successfully saved booster to api/xgboost_model.json")
except Exception as e:
    print("Error:", e)
