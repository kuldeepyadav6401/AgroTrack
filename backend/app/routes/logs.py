from flask import Blueprint, jsonify, session
from database.db import fetch_logs

logs_bp = Blueprint('logs', __name__)

@logs_bp.route('/logs', methods=['GET'])
def logs():
    if 'username' not in session:
        return jsonify({'error': 'Unauthorized'}), 401
    return jsonify(fetch_logs())