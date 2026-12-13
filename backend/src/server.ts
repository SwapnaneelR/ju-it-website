import { createApp } from "./app";
import { env } from "./config/env";
import { connectDB, disconnectDB } from "./config/db";
import { ensureDir, UPLOADS_DIR } from "./utils/file";
import logger from "./utils/logger";

async function start(): Promise<void> {
  ensureDir(UPLOADS_DIR);
  await connectDB();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(`Server running on http://localhost:${env.PORT}`);
  });

  server.on("error", (err) => {
    logger.error("Failed to bind server port", {
      port: env.PORT,
      error: err instanceof Error ? err.message : err,
    });
    process.exit(1);
  });

  const shutdown = (signal: NodeJS.Signals): void => {
    logger.info(`Received ${signal}. Shutting down gracefully…`);
    server.close(() => {
      void disconnectDB()
        .catch((err) => {
          logger.error("Failed to disconnect MongoDB", {
            error: err instanceof Error ? err.message : err,
          });
        })
        .finally(() => process.exit(0));
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  logger.error("Failed to start server", {
    error: err instanceof Error ? err.message : err,
  });
  process.exit(1);
});
