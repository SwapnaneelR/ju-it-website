/**
 * Add the empty year rows of the curriculum table: `npm run curriculum:init`.
 * Adds only missing rows and never changes existing ones.
 */
import { connectDB, disconnectDB } from "../src/config/db";
import { Curriculum } from "../src/models/Curriculum";

const ROWS = [
  { program: "UG", years: "2019–2024" },
  { program: "UG", years: "2014–2019" },
  { program: "PG", years: "2024–2026" },
  { program: "PG", years: "2021–2024" },
  { program: "PG", years: "2019–2021" },
] as const;

async function main(): Promise<void> {
  await connectDB();
  for (const row of ROWS) {
    const result = await Curriculum.updateOne(row, { $setOnInsert: row }, { upsert: true });
    console.log(`${result.upsertedCount ? "added " : "exists"} ${row.program} ${row.years}`);
  }
  await disconnectDB();
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
