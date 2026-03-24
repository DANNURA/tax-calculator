import { closeDbConnection, connectDb, loadSampleProducts } from "../config/db.js";
import Product from "../models/product.model.js";

try {
  await connectDb();

  const products = await loadSampleProducts();

  if (products.length === 0) {
    console.log("No sample products found to seed.");
    process.exit(0);
  }

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Inserted ${products.length} sample products into MongoDB.`);
} catch (error) {
  console.error("Failed to seed products:", error);
  process.exitCode = 1;
} finally {
  await closeDbConnection();
}
