from flask import Flask, request, jsonify
import joblib
import numpy as np
import pandas as pd
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

model_path = os.path.join(os.path.dirname(__file__), "student_social_media_model.joblib")

saved_data = joblib.load(model_path)
model = saved_data["model"]
scaler = saved_data["scaler"]

@app.route("/")
def home():
    return "ML API Running"

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    input_df = pd.DataFrame([[
        data["tiktok"],
        data["instagram"],
        data["whatsapp"],
        data["youtube"],
        data["sleep"],
        data["age"],
        data["gender"]
    ]], columns=[
        "TikTok_Hours",
        "Instagram_Hours",
        "WhatsApp_Hours",
        "YouTube_Hours",
        "Sleep_Hours",
        "Age",
        "Gender"
    ])

    input_scaled = scaler.transform(input_df)
    prediction = model.predict(input_scaled)

    return jsonify({
        "prediction": prediction[0].tolist()
    })

if __name__ == "__main__":
    app.run(debug=True)