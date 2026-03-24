import { asyncHandler } from "../middleware/asyncHandler.js";
import { calculateTax } from "../services/tax.service.js";
import { validateTaxCalculationInput } from "../validators/tax.validator.js";

export const calculateTaxController = asyncHandler(async (req, res) => {
  const { price } = validateTaxCalculationInput(req.body);
  const result = calculateTax(price);

  res.status(200).json(result);
});
