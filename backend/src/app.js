import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import productRoutes from "./routes/product.routes.js";
import taxRoutes from "./routes/tax.routes.js";
import { env } from "./config/env.js";
import { corsMiddleware } from "./middleware/corsMiddleware.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, "../../dist");

const createDevApp = async (app) => {
  const { createServer: createViteServer } = await import("vite");
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });

  app.use(vite.middlewares);
};

const createProductionApp = async (app) => {
  app.use(express.static(distDir));

  app.get("/{*path}", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      next();
      return;
    }

    res.sendFile(path.join(distDir, "index.html"));
  });
};

export const createApp = async () => {
  const app = express();

  app.use(corsMiddleware);
  app.use(express.json());
  app.use("/api", productRoutes);
  app.use("/api/tax", taxRoutes);

  if (env.isProduction) {
    await createProductionApp(app);
  } else {
    await createDevApp(app);
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
