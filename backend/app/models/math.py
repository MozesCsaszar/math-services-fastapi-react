# Math model (placeholder for future ORM or data models)
from pydantic import BaseModel, model_validator
from decimal import Decimal


class ExponentialInputModel(BaseModel):
    base: Decimal
    exponent: Decimal

    @model_validator(mode="after")
    def validate_exponential(self):
        # avoid negative base with non-integer exponent
        if self.base < 0 and self.exponent != int(self.exponent):
            raise ValueError("Base cannot be negative when exponent is not an integer.")
        # avoid zero base with zero or negative exponent
        if self.base == 0 and self.exponent <= 0:
            raise ValueError("Base cannot be zero when Gexponent is zero or negative.")
        # avoid large return values
        if abs(Decimal.log10(abs(self.base))) * abs(self.exponent) > 4000:
            raise ValueError("Result is too large to handle.")
        return self
