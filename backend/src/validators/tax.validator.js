import { ApiError } from "../utils/apiError.js";

export const validateTaxCalculationInput = (body) => {
  if (!body || typeof body !== "object") {
    throw new ApiError(400, "Request body is required");
  }

  const { price } = body;
  const numericPrice = Number(price);

  if (price === "" || price === undefined || price === null) {
    throw new ApiError(400, "Price is required");
  }

  if (Number.isNaN(numericPrice) || !Number.isFinite(numericPrice)) {
    throw new ApiError(400, "Price must be a valid number");
  }

  if (numericPrice <= 0) {
    throw new ApiError(400, "Price must be greater than zero");
  }

  return { price: numericPrice };
};
