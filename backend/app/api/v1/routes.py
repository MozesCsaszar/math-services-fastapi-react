# API routes for math operations (v1)

from decimal import Decimal
from fastapi import APIRouter
from app.services.math_service import MathService
from app.services.history_serice import HistoryService

router = APIRouter()

HistoryService.initialize_db()


@router.get("/power")
async def power(base: Decimal, exponent: Decimal):
    result = MathService.power(base, exponent)
    response = {"result": str(result)}
    HistoryService.log_request(
        endpoint="/power",
        request_params=f"base={base}&exponent={exponent}",
        response=str(response),
    )
    return response


@router.get("/fibonacci")
async def fibonacci(n: int):
    result = MathService.fibonacci(n)
    response = {"result": str(result)}
    HistoryService.log_request(
        endpoint="/fibonacci",
        request_params=f"n={n}",
        response=str(response),
    )
    return response


@router.get("/factorial")
async def factorial(n: int):
    result = MathService.factorial(n)
    response = {"result": str(result)}
    HistoryService.log_request(
        endpoint="/factorial",
        request_params=f"n={n}",
        response=str(response),
    )
    return response


@router.get("/history")
async def get_history(page: int = 1, page_size: int = 10):
    history, total_count = await HistoryService.get_history(page, page_size)
    response = {"history": history, "total_count": total_count}
    HistoryService.log_request(
        endpoint="/history",
        request_params=f"page={page}&page_size={page_size}",
        response=str(response),
    )

    return response
