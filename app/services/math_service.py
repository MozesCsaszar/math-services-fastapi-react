# Math service with business logic


class MathService:
    @staticmethod
    def power(base: int, exponent: int) -> int:
        return base**exponent

    @staticmethod
    def fibonacci(n: int) -> int:
        if n <= 0:
            return 0
        elif n == 1:
            return 1
        else:
            a, b = 0, 1
            for _ in range(2, n + 1):
                a, b = b, a + b
            return b
