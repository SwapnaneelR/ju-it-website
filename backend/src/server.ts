import { createApp } from "./app";
import { env } from "./config/env";
import { connectDB, disconnectDB } from "./config/db";
import { ensureDir, UPLOADS_DIR } from "./utils/file";

async function start(): Promise<void> {
  ensureDir(UPLOADS_DIR);
  await connectDB();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
  });

  const shutdown = (signal: NodeJS.Signals): void => {
    console.log(`Received ${signal}. Shutting down gracefully…`);
    server.close(() => {
      void disconnectDB()
        .catch((err) => {
          console.error(
            "Failed to disconnect MongoDB:",
            err instanceof Error ? err.message : err,
          );
        })
        .finally(() => process.exit(0));
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

start().catch((err) => {
  console.error(
    "Failed to start server:",
    err instanceof Error ? err.message : err,
  );
  process.exit(1);
});
