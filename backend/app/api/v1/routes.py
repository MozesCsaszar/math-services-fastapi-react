# API routes for math operations (v1)

from fastapi import APIRouter
from app.services.math_service import MathService
from app.services.request_logger import RequestLogger

router = APIRouter()

RequestLogger.initialize_db()


@router.get("/power")
async def power(base: int, exponent: int):
    result = MathService.power(base, exponent)
    response = {"result": result}
    RequestLogger.log_request(
        endpoint="/power",
        request_params=f"base={base}&exponent={exponent}",
        response=str(response),
    )
    return response


@router.get("/fibonacci")
async def fibonacci(n: int):
    result = MathService.fibonacci(n)
    response = {"result": result}
    RequestLogger.log_request(
        endpoint="/fibonacci",
        request_params=f"n={n}",
        response=str(response),
    )
    return response


@router.get("/factorial")
async def factorial(n: int):
    result = MathService.factorial(n)
    response = {"result": result}
    RequestLogger.log_request(
        endpoint="/factorial",
        request_params=f"n={n}",
        response=str(response),
    )
    return response
