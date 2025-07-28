import sqlite3
from datetime import datetime
import os


class HistoryService:
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    DB_PATH = os.path.join(BASE_DIR, "..", "request_logs.db")

    @staticmethod
    def initialize_db():
        conn = sqlite3.connect(HistoryService.DB_PATH)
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
        conn = sqlite3.connect(HistoryService.DB_PATH)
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

    @staticmethod
    async def get_entry_count():
        conn = sqlite3.connect(HistoryService.DB_PATH)
        cursor = conn.cursor()

        cursor.execute(
            """SELECT COUNT(*)
            FROM logs
            WHERE endpoint NOT LIKE '/history'
            """
        )
        total_count = cursor.fetchone()[0]
        conn.close()

        return total_count

    @staticmethod
    async def get_history(page: int = 1, page_size: int = 10):
        conn = sqlite3.connect(HistoryService.DB_PATH)
        cursor = conn.cursor()
        offset = (page - 1) * page_size

        cursor.execute(
            """
            SELECT *
            FROM logs
            WHERE endpoint NOT LIKE '/history'
            ORDER BY timestamp DESC LIMIT ? OFFSET ?
            """,
            (page_size, offset),
        )

        logs = cursor.fetchall()

        conn.close()

        history = [
            {
                "id": log[0],
                "timestamp": log[1],
                "endpoint": log[2],
                "request_params": log[3],
                "response": log[4],
            }
            for log in logs
        ]

        return history, await HistoryService.get_entry_count()
