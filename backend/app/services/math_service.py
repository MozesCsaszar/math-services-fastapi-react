from decimal import Decimal


class MathService:
    @staticmethod
    def power(base: Decimal, exponent: Decimal) -> Decimal:
        return base**exponent

    @staticmethod
    def fibonacci(n: int) -> int:
        neg = n < 0
        n = abs(n)
        res = 0 if n == 0 else 1
        if n != 1 and n != 0:
            a, b = 0, 1
            for _ in range(2, n + 1):
                a, b = b, a + b
            res = b
        return -res if neg and n % 2 == 0 else res

    @staticmethod
    def factorial(n: int) -> int:
        if n < 0:
            raise ValueError("Factorial is not defined for negative numbers")
        result = 1
        for i in range(2, n + 1):
            result *= i
        return result
