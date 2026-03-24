import { getProducts } from "../services/product.service.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const getProductsController = asyncHandler(async (_req, res) => {
  const products = await getProducts();
  res.status(200).json(products);
});
