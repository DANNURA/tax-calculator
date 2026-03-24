import Product from "../models/product.model.js";

export const getProducts = async () =>
  Product.find({}, { _id: 0, createdAt: 0, updatedAt: 0 }).sort({ name: 1 }).lean();
