import { connectDB, disconnectDB } from "../src/config/db";
import { Admin } from "../src/models/Admin";

async function main(): Promise<void> {
  await connectDB();
  try {
    const missing = await Admin.updateMany(
      { status: { $exists: false } },
      { status: "approved" },
    );
    const testAdmin = await Admin.updateOne(
      { email: "test@ju.edu" },
      { status: "approved" },
    );

    console.log("fixed missing status:", missing.modifiedCount);
    console.log("fixed testsuper:", testAdmin.modifiedCount);
  } finally {
    await disconnectDB();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
