import os

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../"))

UPLOAD_FOLDER = os.path.join(BASE_DIR, "data/uploads")

DB_PATH = os.path.join(BASE_DIR, "data/agrotrack.db")

MODEL_PATH = os.path.join(BASE_DIR, "backend/app/models/mobilenet_model.keras")