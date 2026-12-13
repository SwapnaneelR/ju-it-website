import "dotenv/config";
import { defineConfig } from "vitest/config";

const realMongoUri = process.env.MONGODB_URI ?? "";

export default defineConfig({
  test: {
    environment: "node",
    globals: false,
    testTimeout: 30_000,
    hookTimeout: 60_000,
    env: {
      NODE_ENV: "test",
      JWT_SECRET: process.env.JWT_SECRET ?? "test-jwt-secret",
      // Unit tests import `env` but never connect. Integration tests use
      // TEST_MONGODB_URI, so they skip when no real URI is configured.
      MONGODB_URI: realMongoUri || "mongodb://127.0.0.1:27017/ju-it-unit",
      TEST_MONGODB_URI: realMongoUri,
      ATTACHMENT_BASE_URL: "http://localhost:5000",
      MAX_FILE_SIZE_MB: "5",
      DEFAULT_EXPIRY_DAYS: "30",
      // Fake values, so a test can never reach the real Drive.
      GOOGLE_CLIENT_ID: "test-client",
      GOOGLE_CLIENT_SECRET: "test-secret",
      GOOGLE_REFRESH_TOKEN: "test-refresh",
      GOOGLE_DRIVE_FOLDER_ID: "test-folder",
    },
  },
});
