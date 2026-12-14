import { createApp } from "../src/app";
import { connectDB } from "../src/config/db";

const app = createApp();

export default async function handler(req: any, res: any) {
  await connectDB();
  app(req, res);
}
