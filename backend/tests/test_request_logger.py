import os
import sqlite3
import tempfile
import pytest
from backend.app.services.history_serice import HistoryService


class TestRequestLogger:
    @pytest.fixture(autouse=True)
    def setup_temp_db(self, monkeypatch):
        # Create a temporary file for the database
        temp_db = tempfile.NamedTemporaryFile(delete=False)
        monkeypatch.setattr(HistoryService, "DB_PATH", temp_db.name)
        HistoryService.initialize_db()
        yield
        temp_db.close()
        os.unlink(temp_db.name)

    def test_log_request(self):
        endpoint = "/test-endpoint"
        params = "a=1&b=2"
        response = '{"result": 3}'
        HistoryService.log_request(endpoint, params, response)

        # Verify log entry
        conn = sqlite3.connect(HistoryService.DB_PATH)
        cursor = conn.cursor()
        cursor.execute("SELECT endpoint, request_params, response FROM logs")
        row = cursor.fetchone()
        conn.close()

        assert row == (endpoint, params, response)
