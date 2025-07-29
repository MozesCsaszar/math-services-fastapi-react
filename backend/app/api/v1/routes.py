# API routes for math operations (v1)

from fastapi import APIRouter, Query, HTTPException
from app.services.math_service import MathService
from app.services.history_serice import HistoryService
from decimal import Decimal

router = APIRouter()

HistoryService.initialize_db()


@router.get("/power")
async def power(base: Decimal, exponent: Decimal):
    # validate
    if base < 0 and exponent != int(exponent):
        raise HTTPException(
            status_code=422,
            detail="Base cannot be negative when exponent is not an integer.",
        )
    # avoid zero base with zero or negative exponent
    if base == 0 and exponent <= 0:
        raise HTTPException(
            status_code=422,
            detail="Base cannot be zero when exponent is zero or negative.",
        )
    # avoid large return values
    if abs(Decimal.log10(abs(base))) * abs(exponent) > 4000:
        raise HTTPException(
            status_code=422,
            detail="Result is too large to handle.",
        )

    # calculate power
    result = MathService.power(base, exponent)
    response = {"result": str(result)}
    HistoryService.log_request(
        endpoint="/power",
        request_params=f"base={base}&exponent={exponent}",
        response=str(response),
    )
    return response


@router.get("/fibonacci")
async def fibonacci(n: int = Query(..., ge=-10000, le=10000)):
    result = MathService.fibonacci(n)
    response = {"result": str(result)}
    HistoryService.log_request(
        endpoint="/fibonacci",
        request_params=f"n={n}",
        response=str(response),
    )
    return response


@router.get("/factorial")
async def factorial(n: int = Query(..., ge=0, le=1000)):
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
