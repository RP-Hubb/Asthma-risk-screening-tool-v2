from api.ml.preprocessing import preprocess_for_xgboost
from api.ml.prediction import predict_asthma_probability
from api.ml.explainability import get_shap_explanation

payload = {
    "HeartDisease": "No",
    "BMI": 25.5,
    "Smoking": "No",
    "AlcoholDrinking": "No",
    "Stroke": "No",
    "PhysicalHealth": 0,
    "MentalHealth": 0,
    "DiffWalking": "No",
    "Sex": "Male",
    "AgeCategory": "30-34",
    "Race": "White",
    "Diabetic": "No, borderline diabetes",
    "PhysicalActivity": "Yes",
    "GenHealth": "Excellent",
    "SleepTime": 8
}

features = preprocess_for_xgboost(payload)
print("Features:", features)

prob = predict_asthma_probability(features)
print("Probability:", prob)

shap_exp = get_shap_explanation(features)
print("SHAP explanation:", shap_exp)
