# websocket/routes.py
from fastapi import APIRouter, WebSocket
from app.websocket.manager import manager

ws_router = APIRouter()


@ws_router.websocket("/history/updates")
async def websocket_updates(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Wait for message or keep alive (optional)
            text = await websocket.receive_text()
            if text == "update":
                await manager.broadcast()
    except Exception:
        pass
    finally:
        manager.disconnect(websocket)
