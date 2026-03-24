import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { env } from "./env.js";
import Product from "../models/product.model.js";

const dbPath = new URL("../../db.json", import.meta.url);

export const connectDb = async () => {
  await mongoose.connect(env.mongoUri, {
    dbName: env.mongoDbName,
  });
};

export const seedProductsIfEmpty = async () => {
  const existingCount = await Product.countDocuments();

  if (existingCount > 0) {
    return;
  }

  const file = await readFile(dbPath, "utf8");
  const data = JSON.parse(file);
  const products = (data.products ?? []).map((product) => ({
    name: product.name,
    price: product.price,
    taxApplicable:
      typeof product.taxApplicable === "boolean"
        ? product.taxApplicable
        : Number(product.vatRate ?? 0) > 0,
  }));

  if (products.length > 0) {
    await Product.insertMany(products);
  }
};

export const loadSampleProducts = async () => {
  const file = await readFile(dbPath, "utf8");
  const data = JSON.parse(file);

  return (data.products ?? []).map((product) => ({
    name: product.name,
    price: product.price,
    taxApplicable:
      typeof product.taxApplicable === "boolean"
        ? product.taxApplicable
        : Number(product.vatRate ?? 0) > 0,
  }));
};

export const closeDbConnection = async () => {
  if (mongoose.connection.readyState === 0) {
    return;
  }

  await mongoose.connection.close();
};
