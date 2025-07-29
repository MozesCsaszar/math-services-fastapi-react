function formatNumber(value, floatPrecision = 3, threshold = 1e10) {
  value = Number(value); // Ensure value is a number
  if (typeof value === "number") {
    // Handle NaN and Infinity
    if (isNaN(value)) {
      return "Invalid Number";
    }
    if (!isFinite(value)) {
      return (value < 0 ? "-" : "+") + "∞";
    }
    // Convert to exponential if too large
    if (
      Math.abs(value) >= threshold ||
      (Math.abs(value) < 1e-3 && value != 0)
    ) {
      console.log(value);
      return value.toExponential(floatPrecision);
    }

    // Round to specified precision
    if (!Number.isInteger(value)) {
      return value.toFixed(floatPrecision);
    }

    // Small integers: return as-is
    return value.toString();
  }

  return value; // fallback for non-number types
}

export { formatNumber };
