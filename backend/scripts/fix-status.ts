import "dotenv/config";
import mongoose from "mongoose";
import { Admin } from "../models/Admin";

async function main() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const r = await Admin.updateMany({ status: { $exists: false } }, { status: "approved" });
  const r2 = await Admin.updateOne({ email: "test@ju.edu" }, { status: "approved" });
  console.log("fixed missing status:", r.modifiedCount);
  console.log("fixed testsuper:", r2.modifiedCount);
  await mongoose.disconnect();
}

main();
