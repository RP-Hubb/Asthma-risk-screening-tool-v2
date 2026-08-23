from pydantic import BaseModel, Field
from typing import Literal

class AsthmaRiskInput(BaseModel):
    HeartDisease: Literal["Yes", "No"]
    BMI: float
    Smoking: Literal["Yes", "No"]
    AlcoholDrinking: Literal["Yes", "No"]
    Stroke: Literal["Yes", "No"]
    PhysicalHealth: int = Field(ge=0, le=30)
    MentalHealth: int = Field(ge=0, le=30)
    DiffWalking: Literal["Yes", "No"]
    Sex: Literal["Female", "Male"]
    AgeCategory: Literal[
        "18-24", "25-29", "30-34", "35-39", "40-44", "45-49",
        "50-54", "55-59", "60-64", "65-69", "70-74", "75-79", "80 or older"
    ]
    Race: Literal["Asian", "Black", "Hispanic", "Other", "White"]
    Diabetic: Literal["No", "No, borderline diabetes", "Yes", "Yes (during pregnancy)"]
    PhysicalActivity: Literal["Yes", "No"]
    GenHealth: Literal["Poor", "Fair", "Good", "Very good", "Excellent"]
    SleepTime: int = Field(ge=0, le=24)

    model_config = {"extra": "forbid"}
