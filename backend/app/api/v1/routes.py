# API routes for math operations (v1)

from fastapi import APIRouter
from app.services.math_service import MathService

router = APIRouter()


@router.get("/power")
async def power(base: int, exponent: int):
    return {"result": MathService.power(base, exponent)}


@router.get("/fibonacci")
async def fibonacci(n: int):
    return {"result": MathService.fibonacci(n)}
