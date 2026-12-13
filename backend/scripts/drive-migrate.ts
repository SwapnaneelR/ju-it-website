/**
 * Copy attachments still on this computer into Drive: `npm run drive:migrate`.
 *
 * Writes `drive_file_id` on those notices. The local files and their names are
 * kept, so older code still works. Safe to run again.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { env } from "../src/config/env";
import { connectDB, disconnectDB } from "../src/config/db";
import { Notice } from "../src/models/Notice";
import * as drive from "../src/services/drive.service";
import { ATTACHMENT_TYPES } from "../src/utils/attachment";
import { UPLOADS_DIR } from "../src/utils/file";

async function copy(filename: string, type: string | null, title: string): Promise<string> {
  const data = readFileSync(path.join(UPLOADS_DIR, filename));
  const mimeType = Object.keys(ATTACHMENT_TYPES).find((mime) => ATTACHMENT_TYPES[mime] === type);
  if (!mimeType) throw new Error(`unknown file type "${type}"`);

  const name = `${title.replace(/[\\/:*?"<>|]+/g, "-")}${path.extname(filename)}`;
  const url = await drive.createUploadSession({ name, mimeType, size: data.length }, env.CORS_ORIGIN);
  const res = await fetch(url, { method: "PUT", body: data });
  if (!res.ok) throw new Error(`upload failed (HTTP ${res.status})`);
  const { id } = (await res.json()) as { id: string };
  await drive.shareWithLink(id);
  return id;
}

async function main(): Promise<void> {
  await connectDB();
  const notices = await Notice.find({ attachment_url: { $ne: null }, drive_file_id: null });
  console.log(`${notices.length} notice(s) to copy.`);

  for (const notice of notices) {
    try {
      const id = await copy(notice.attachment_url as string, notice.attachment_type, notice.title);
      await Notice.updateOne({ _id: notice._id }, { drive_file_id: id }, { timestamps: false });
      console.log(`ok      ${notice.title}`);
    } catch (err) {
      console.log(`skipped ${notice.title}: ${(err as Error).message}`);
    }
  }
  await disconnectDB();
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
