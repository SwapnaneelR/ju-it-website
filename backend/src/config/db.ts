import mongoose from "mongoose";
import { env } from "./env";
import logger from "../utils/logger";

let _connection: Promise<void> | null = null;

export function connectDB(): Promise<void> {
  if (!_connection) {
    _connection = mongoose
      .connect(env.MONGODB_URI)
      .then(() => { logger.info("MongoDB connected"); })
      .catch((err) => { _connection = null; throw err; });
  }
  return _connection;
}

export async function disconnectDB(): Promise<void> {
  _connection = null;
  await mongoose.disconnect();
  logger.info("MongoDB disconnected");
}
