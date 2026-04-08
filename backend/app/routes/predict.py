from flask import Blueprint, request, jsonify, session
from services.ai_service import predict_image
from services.risk_service import compute_risk
from services.alert_service import generate_alert
from services.suggestion_service import generate_suggestion
from database.db import insert_log
import os
from config import UPLOAD_FOLDER

predict_bp = Blueprint('predict', __name__)

@predict_bp.route('/predict', methods=['POST'])
def predict():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    file = request.files['image']
    temp = float(request.form['temp'])
    humidity = float(request.form['humidity'])

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    disease, confidence = predict_image(filepath)

    risk = compute_risk(disease, temp, humidity)
    alert = generate_alert(risk)
    suggestion = generate_suggestion(disease, risk)

    insert_log(disease, risk, temp, humidity)

    return jsonify({
        "disease": disease,
        "confidence": confidence,
        "risk": risk,
        "alert": alert,
        "suggestion": suggestion
    })