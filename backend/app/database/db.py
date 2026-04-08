import sqlite3
from config import DB_PATH

def connect():
    return sqlite3.connect(DB_PATH)

def init_db():
    conn = connect()
    c = conn.cursor()
    c.execute("""
    CREATE TABLE IF NOT EXISTS logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        disease TEXT,
        risk TEXT,
        temp REAL,
        humidity REAL,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)
    conn.commit()
    conn.close()

def insert_log(disease, risk, temp, humidity):
    conn = connect()
    c = conn.cursor()
    c.execute("INSERT INTO logs (disease, risk, temp, humidity) VALUES (?, ?, ?, ?)",
              (disease, risk, temp, humidity))
    conn.commit()
    conn.close()

def fetch_logs():
    conn = connect()
    c = conn.cursor()
    c.execute("SELECT * FROM logs ORDER BY timestamp DESC")
    data = c.fetchall()
    conn.close()
    return data