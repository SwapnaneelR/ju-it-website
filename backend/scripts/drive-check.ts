/**
 * Upload, share, open and trash one small test file: `npm run drive:check`.
 * Touches Drive only, not the database.
 */
import { env } from "../src/config/env";
import * as drive from "../src/services/drive.service";

async function main(): Promise<void> {
  const body = "JU IT storage check";
  const url = await drive.createUploadSession(
    { name: "storage-check.pdf", mimeType: "application/pdf", size: body.length },
    env.CORS_ORIGIN,
  );
  const upload = await fetch(url, { method: "PUT", headers: { Origin: env.CORS_ORIGIN }, body });
  if (!upload.ok) throw new Error(`Upload failed (HTTP ${upload.status}).`);
  const { id } = (await upload.json()) as { id: string };
  console.log("ok  upload");

  try {
    const allowed = upload.headers.get("access-control-allow-origin");
    console.log(allowed ? "ok  browser uploads allowed" : "??  no CORS header: test an upload in the browser");

    await drive.shareWithLink(id);
    console.log("ok  shared by link");

    // Signed out, as a visitor would be.
    const visitor = await fetch(drive.downloadUrl(id));
    if ((await visitor.text()) !== body) {
      throw new Error("A signed-out visitor could not download the file. The account may block link sharing.");
    }
    console.log("ok  signed-out download");
  } finally {
    await drive.trashFile(id);
    console.log("ok  moved to trash");
  }
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
