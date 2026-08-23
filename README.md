# Asthma Risk Screening Tool

An end-to-end machine learning application that predicts the risk of asthma based on health and lifestyle indicators. It provides a FastAPI backend for model inference and a modern React (Vite) frontend for risk screening, results visualization, and model methodology comparison.

## Architecture

* **Backend**: FastAPI (Python) serving a trained XGBoost model.
* **Frontend**: React + Vite + Vanilla CSS, featuring a responsive, modern UI.
* **Machine Learning**: XGBoost classifier trained on health data, with SHAP integration for explainability.

## Features

1. **Risk Assessment**: A user-friendly form to input 15 health parameters (e.g., BMI, smoking status, age category).
2. **Model Insights**: Shows how the XGBoost model came to its conclusion using SHAP feature importance.
3. **Methodology & Comparison**: A dashboard comparing various classification models (Random Forest, Logistic Regression, XGBoost, etc.) tested during development.

## Setup & Installation

### 1. Backend Setup

Ensure you have Python 3.9+ installed.

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

Run the backend server:
```bash
uvicorn main:app --reload
```
The API will be available at `http://127.0.0.1:8000`.

### 2. Frontend Setup

Ensure you have Node.js 18+ installed.

```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

## Machine Learning Pipeline

The underlying model uses 21 specific features after one-hot encoding categorical variables. No feature scaling is applied, in accordance with tree-based model best practices. The models were evaluated on Accuracy, ROC-AUC, Sensitivity, and Specificity, with XGBoost chosen for deployment due to its optimal balance of performance metrics.
