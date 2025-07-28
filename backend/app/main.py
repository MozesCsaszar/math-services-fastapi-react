# FastAPI main app

from fastapi import FastAPI
from app.core.config import settings
from app.api.v1.routes import router as api_router
from app.api.v1.sockets import ws_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title=settings.PROJECT_NAME)

# Add CORS middleware to allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React's dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.API_V1_STR)

app.include_router(ws_router, prefix=settings.API_WS_STR)
