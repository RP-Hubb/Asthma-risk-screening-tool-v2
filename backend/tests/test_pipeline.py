import pytest
from backend.ml.preprocessing import preprocess_for_xgboost, MODEL
from backend.ml.schema import AsthmaRiskInput
from backend.ml.prediction import predict_asthma_probability
from backend.ml.explainability import get_shap_explanation

VALID_PAYLOAD = {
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
    "Race": "Asian",
    "Diabetic": "No",
    "PhysicalActivity": "Yes",
    "GenHealth": "Excellent",
    "SleepTime": 8
}

def test_exact_15_raw_inputs_accepted():
    # Test 1
    input_data = AsthmaRiskInput(**VALID_PAYLOAD)
    assert len(input_data.model_dump()) == 15

def test_missing_input_rejected():
    # Test 2
    payload = VALID_PAYLOAD.copy()
    del payload["BMI"]
    with pytest.raises(ValueError):
         AsthmaRiskInput(**payload)

def test_extra_input_rejected():
    # Test 3
    payload = VALID_PAYLOAD.copy()
    payload["ExtraField"] = "Yes"
    with pytest.raises(ValueError):
         AsthmaRiskInput(**payload)

def test_invalid_categorical_value_rejected():
    # Test 4
    payload = VALID_PAYLOAD.copy()
    payload["Sex"] = "Alien"
    with pytest.raises(ValueError):
         AsthmaRiskInput(**payload)

def test_preprocessing_produces_exactly_21_features():
    # Test 5
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    assert df.shape[1] == 21

def test_exact_21_feature_names_verified():
    # Test 6
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    assert list(df.columns) == MODEL

def test_exact_feature_order_verified():
    # Test 7
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    assert list(df.columns) == MODEL

def test_saved_xgboost_model_accepts_processed_data():
    # Test 8
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    prob = predict_asthma_probability(df)
    assert prob is not None

def test_probability_is_valid():
    # Test 9
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    prob = predict_asthma_probability(df)
    assert 0.0 <= prob <= 1.0

def test_shap_uses_same_21_feature_representation():
    # Test 10
    df = preprocess_for_xgboost(VALID_PAYLOAD)
    exp = get_shap_explanation(df)
    assert len(exp["contributions"]) == 21

def test_full_pipeline_works():
    # Test 11
    input_data = AsthmaRiskInput(**VALID_PAYLOAD).model_dump()
    df = preprocess_for_xgboost(input_data)
    prob = predict_asthma_probability(df)
    exp = get_shap_explanation(df)
    assert prob >= 0
    assert "expected_value" in exp
