from flask import Blueprint, request, jsonify

sensor_bp = Blueprint('sensor', __name__)

data = {"temp": 0, "humidity": 0}

@sensor_bp.route('/sensor', methods=['POST'])
def update():
    global data
    data["temp"] = request.json["temp"]
    data["humidity"] = request.json["humidity"]
    return jsonify({"status": "ok"})