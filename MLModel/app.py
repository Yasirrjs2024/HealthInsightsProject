# app.py listens on port 8081 and provides endpoint /predict that accepts a POST request
# with JSON data containing heartRate, temperature, systolicBP, diastolicBP, and bloodSugar.
# It returns a prediction based on the input data.

from flask import Flask, request, jsonify
import joblib
import numpy as np
import pandas as pd
import os
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    accuracy_score, classification_report, confusion_matrix
)

app = Flask(__name__)

# Set path to the raw data and model files
DATA_FILE = "raw_data/health_dataset.csv"
TEST_DATA_FILE = "raw_data/health_test_dataset.csv"
MODEL_FILE = "model/health_risk_model.pkl"

# Load Dataset files
print("🔄 Loading dataset...")
if not os.path.exists(DATA_FILE) or not os.path.exists(TEST_DATA_FILE):
    print("❌ One or both dataset files not found.")
    exit(1)
df = pd.read_csv(DATA_FILE)
test_df = pd.read_csv(TEST_DATA_FILE)
print("✅ Dataset successfully loaded!")

# Define features and target
features = ["heart_rate", "temperature", "systolic_bp", "diastolic_bp", "blood_sugar"]
target = "risk_label"

# Handle missing values
df.dropna(inplace=True)
test_df.dropna(inplace=True)

# Extract feature arrays
X = df[features].values
y = df[target].values

# Apply StandardScaler
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
joblib.dump(scaler, "model/scaler.pkl")  # Save the scaler

# Train the model if it doesn't exist
if not os.path.exists(MODEL_FILE):
    print("🔄 Training model...")
    model = LogisticRegression()
    model.fit(X_scaled, y)
    joblib.dump(model, MODEL_FILE)
    print("✅ Model trained and saved!")
else:
    print("🔄 Loading existing trained model...")
    model = joblib.load(MODEL_FILE)

# Load test dataset
print("🔄 Evaluating model on external test set...")
X_test = test_df[features].values
y_test = test_df[target].values
X_test_scaled = scaler.transform(X_test)

# Make predictions
y_pred = model.predict(X_test_scaled)
accuracy = accuracy_score(y_test, y_pred)
report = classification_report(y_test, y_pred)
print(f"📊 Test Accuracy: {accuracy:.4f}")
print("📑 Classification Report:\n", report)

# Visualization
# 1: Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
plt.figure(figsize=(6, 6))
sns.heatmap(cm, annot=True, fmt="d", linewidths=5, square=True, cmap="Blues")
plt.title("Confusion Matrix", size=15)
plt.xlabel("Predicted Labels", size=12)
plt.ylabel("Actual Labels", size=12)
plt.show()

# 2: Feature Importance
importance = model.coef_[0]
plt.figure(figsize=(8, 6))
plt.barh(features, importance, color="skyblue")
plt.xlabel("Feature Importance", size=12)
plt.ylabel("Feature", size=12)
plt.title("Feature Importance Plot", size=15)
plt.show()

# 3: Feature Distribution
plt.figure(figsize=(12, 10))
for i, feature in enumerate(features, 1):
    plt.subplot(2, 3, i)
    sns.histplot(df[feature], kde=True)
    plt.title(f"{feature} Distribution", size=12)
plt.tight_layout()
plt.show()

# 4: Pair plot
sns.pairplot(df, hue="risk_label", diag_kind="kde")
plt.show()

# 5: Correlation Matrix
plt.figure(figsize=(8, 6))
sns.heatmap(df.corr(), annot=True, cmap="coolwarm")
plt.title("Correlation Matrix", size=15)
plt.show()

# 6: Violin plot
plt.figure(figsize=(12, 10))
for i, feature in enumerate(features, 1):
    plt.subplot(2, 3, i)
    sns.violinplot(x="risk_label", y=feature, data=df)
    plt.title(f"{feature} vs Risk Label", size=12)
plt.tight_layout()
plt.show()

# Deployment (API Endpoint)
@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Parse JSON data (convert input to NumPy array)
        data = request.json
        heart_rate = float(data["heartRate"])
        temperature = float(data["temperature"])
        systolic_bp = float(data["systolicBP"])
        diastolic_bp = float(data["diastolicBP"])
        blood_sugar = float(data["bloodSugar"])

        # Compute Anomalies based on input data
        anomalies = []
        if heart_rate > 110:
            anomalies.append("High Heart Rate")
        if heart_rate < 50:
            anomalies.append("Low Heart Rate")
        if temperature > 39.0:
            anomalies.append("Extreme Fever")
        if temperature < 35.0:
            anomalies.append("Hypothermia Risk")
        if systolic_bp > 150:
            anomalies.append("Hypertension Warning")
        if systolic_bp < 90:
            anomalies.append("Low Blood Pressure")
        if blood_sugar > 180:
            anomalies.append("Diabetes Risk")
        if blood_sugar < 70:
            anomalies.append("Low Blood Sugar Warning")

        # Compute Trends based on input data
        trends = {
            "heartRate": "Stable" if 50 <= heart_rate <= 100 else ("Increasing" if heart_rate > 100 else "Decreasing"),
            "temperature": "Normal" if 35.0 <= temperature <= 37.5 else ("Fever" if temperature > 37.5 else "Hypothermia"),
            "systolicBP": "Normal" if 90 <= systolic_bp <= 130 else ("Hypertension" if systolic_bp > 130 else "Hypotension"),
            "diastolicBP": "Normal" if 60 <= diastolic_bp <= 80 else ("Hypertension" if diastolic_bp > 80 else "Hypotension"),
            "bloodSugar": "Normal" if 70 <= blood_sugar <= 140 else ("Hyperglycemia" if blood_sugar > 140 else "Hypoglycemia")
        }

        # Apply Refined Borderline Cases Logic
        if heart_rate > 110 or temperature > 39.0 or systolic_bp > 150 or blood_sugar > 180:
            result = "High Risk"
        elif (100 <= heart_rate <= 110 or
              37.5 <= temperature <= 39.0 or
              130 <= systolic_bp <= 150 or
              140 <= blood_sugar <= 180):
            result = "Monitor Closely"
        else:
            # If no clear decision, fall back to ML model prediction
            features = np.array([heart_rate, temperature, systolic_bp, diastolic_bp, blood_sugar]).reshape(1, -1)
            scaler = joblib.load("model/scaler.pkl")
            features_scaled = scaler.transform(features)
            prediction = model.predict(features_scaled)[0]
            result = "High Risk" if prediction == 1 else "Normal"
        return jsonify({
            "prediction": result,
            "anomalies": anomalies,
            "trends": trends
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8081, debug=True)
