# App configuration

import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = os.getenv("PROJECT_NAME", "Math API")
    API_WS_STR: str = "/ws"


settings = Settings()
