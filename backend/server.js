import { createApp } from "./src/app.js";
import { closeDbConnection, connectDb, seedProductsIfEmpty } from "./src/config/db.js";
import { env } from "./src/config/env.js";

await connectDb();
await seedProductsIfEmpty();

const app = await createApp();
const server = app.listen(env.port, () => {
  const mode = env.isProduction ? "production" : "development";
  console.log(`Backend server running in ${mode} on http://localhost:${env.port}`);
});

const shutdown = () => {
  server.close(async () => {
    await closeDbConnection();
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
