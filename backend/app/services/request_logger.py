import sqlite3
from datetime import datetime
import os


class RequestLogger:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    DB_PATH = os.path.join(BASE_DIR, "..", "request_logs.db")

    @staticmethod
    def initialize_db():
        conn = sqlite3.connect(RequestLogger.DB_PATH)
        cursor = conn.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                endpoint TEXT,
                request_params TEXT,
                response TEXT
            )
            """
        )
        conn.commit()
        conn.close()

    @staticmethod
    def log_request(endpoint: str, request_params: str, response: str):
        conn = sqlite3.connect(RequestLogger.DB_PATH)
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO logs (timestamp, endpoint, request_params, response)
            VALUES (?, ?, ?, ?)
        """,
            (datetime.now().isoformat(), endpoint, request_params, response),
        )
        conn.commit()
        conn.close()
