import { ApiError } from "../utils/apiError.js";

const DEFAULT_VAT_RATE = 7.5;

export const calculateTax = (price, vatRate = DEFAULT_VAT_RATE) => {
  const numericPrice = Number(price);

  if (Number.isNaN(numericPrice) || !Number.isFinite(numericPrice)) {
    throw new ApiError(400, "Price must be a valid number");
  }

  const vat = (numericPrice * vatRate) / 100;

  return {
    vat: Number(vat.toFixed(2)),
    total: Number((numericPrice + vat).toFixed(2)),
  };
};
