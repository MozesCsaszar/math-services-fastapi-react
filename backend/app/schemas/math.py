# Math schemas (for request/response validation)

from pydantic import BaseModel


class PowerRequest(BaseModel):
    base: int
    exponent: int


class FibonacciRequest(BaseModel):
    n: int
