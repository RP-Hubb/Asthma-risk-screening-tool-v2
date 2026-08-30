BINARY = ["HeartDisease","Smoking","AlcoholDrinking","Stroke","DiffWalking","PhysicalActivity"]
SEX = {"Female":0,"Male":1}
AGE = {"18-24":0,"25-29":1,"30-34":2,"35-39":3,"40-44":4,"45-49":5,"50-54":6,"55-59":7,"60-64":8,"65-69":9,"70-74":10,"75-79":11,"80 or older":12}
HEALTH = {"Poor":0,"Fair":1,"Good":2,"Very good":3,"Excellent":4}
USER = ["HeartDisease","BMI","Smoking","AlcoholDrinking","Stroke","PhysicalHealth","MentalHealth","DiffWalking","Sex","AgeCategory","Race","Diabetic","PhysicalActivity","GenHealth","SleepTime"]
MODEL = ["HeartDisease","BMI","Smoking","AlcoholDrinking","Stroke","PhysicalHealth","MentalHealth","DiffWalking","Sex","AgeCategory","PhysicalActivity","GenHealth","SleepTime","Race_Asian","Race_Black","Race_Hispanic","Race_Other","Race_White","Diabetic_No, borderline diabetes","Diabetic_Yes","Diabetic_Yes (during pregnancy)"]

def preprocess_for_xgboost(payload: dict) -> list[float]:
    missing = [x for x in USER if x not in payload]
    extra = [x for x in payload if x not in USER]
    if missing:
        raise ValueError(f"Missing required features: {missing}")
    if extra:
        raise ValueError(f"Unexpected features: {extra}")
    
    # Process categorical mappings
    processed = {}
    for k, v in payload.items():
        if k in BINARY:
            processed[k] = 1 if v == "Yes" else 0
        elif k == "Sex":
            processed[k] = SEX.get(v)
        elif k == "AgeCategory":
            processed[k] = AGE.get(v)
        elif k == "GenHealth":
            processed[k] = HEALTH.get(v)
        else:
            processed[k] = v
            
    # Check for invalid mappings
    if None in processed.values():
        raise ValueError("Invalid categorical value supplied.")

    # One-hot encoding for Race (baseline is American Indian/Alaskan Native)
    race_val = processed.pop("Race")
    for r in ["Asian", "Black", "Hispanic", "Other", "White"]:
        processed[f"Race_{r}"] = 1 if race_val == r else 0

    # One-hot encoding for Diabetic (baseline is No)
    diabetic_val = processed.pop("Diabetic")
    for d in ["No, borderline diabetes", "Yes", "Yes (during pregnancy)"]:
        processed[f"Diabetic_{d}"] = 1 if diabetic_val == d else 0
        
    # Construct final row
    final_row = []
    for c in MODEL:
        val = processed.get(c, 0.0)
        final_row.append(float(val))
        
    return final_row
