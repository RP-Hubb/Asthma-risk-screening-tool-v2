import pandas as pd

BINARY = ["HeartDisease","Smoking","AlcoholDrinking","Stroke","DiffWalking","PhysicalActivity"]
SEX = {"Female":0,"Male":1}
AGE = {"18-24":0,"25-29":1,"30-34":2,"35-39":3,"40-44":4,"45-49":5,"50-54":6,"55-59":7,"60-64":8,"65-69":9,"70-74":10,"75-79":11,"80 or older":12}
HEALTH = {"Poor":0,"Fair":1,"Good":2,"Very good":3,"Excellent":4}
USER = ["HeartDisease","BMI","Smoking","AlcoholDrinking","Stroke","PhysicalHealth","MentalHealth","DiffWalking","Sex","AgeCategory","Race","Diabetic","PhysicalActivity","GenHealth","SleepTime"]
MODEL = ["HeartDisease","BMI","Smoking","AlcoholDrinking","Stroke","PhysicalHealth","MentalHealth","DiffWalking","Sex","AgeCategory","PhysicalActivity","GenHealth","SleepTime","Race_Asian","Race_Black","Race_Hispanic","Race_Other","Race_White","Diabetic_No, borderline diabetes","Diabetic_Yes","Diabetic_Yes (during pregnancy)"]

def preprocess_for_xgboost(payload: dict) -> pd.DataFrame:
    missing = [x for x in USER if x not in payload]
    extra = [x for x in payload if x not in USER]
    if missing:
        raise ValueError(f"Missing required features: {missing}")
    if extra:
        raise ValueError(f"Unexpected features: {extra}")
    df = pd.DataFrame([payload]).copy()
    for c in BINARY:
        df[c] = df[c].map({"Yes":1,"No":0})
    df["Sex"] = df["Sex"].map(SEX)
    df["AgeCategory"] = df["AgeCategory"].map(AGE)
    df["GenHealth"] = df["GenHealth"].map(HEALTH)
    if df.isna().any().any():
        raise ValueError("Invalid categorical value supplied.")
    df = pd.get_dummies(df, columns=["Race","Diabetic"], drop_first=True)
    for c in MODEL:
        if c not in df.columns:
            df[c] = False
    return df[MODEL].astype(float)
