import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });
dotenv.config();

export const env = {
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
  isProduction:
    process.argv.includes("--prod") || process.env.NODE_ENV === "production",
  mongoDbName: process.env.MONGO_DB_NAME ?? process.env.MONGODB_DB_NAME ?? "tax_calculator",
  mongoUri: process.env.MONGO_URI ?? process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017",
  port: Number(process.env.PORT) || 5000,
};
