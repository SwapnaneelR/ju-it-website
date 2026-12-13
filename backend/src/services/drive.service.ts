/**
 * Google Drive storage for notice attachments, over the REST API.
 *
 * The app signs in as one Google account with the `drive.file` scope, so it can
 * only see files it created itself. Run `npm run drive:setup` to connect one.
 */
import { env } from "../config/env";
import { AppError } from "../middleware/error.middleware";
import logger from "../utils/logger";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API_URL = "https://www.googleapis.com/drive/v3/files";
const UPLOAD_URL = "https://www.googleapis.com/upload/drive/v3/files";

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  parents: string[];
  trashed: boolean;
}

export function viewUrl(id: string): string {
  return `https://drive.google.com/file/d/${id}/view`;
}

export function downloadUrl(id: string): string {
  return `https://drive.google.com/uc?export=download&id=${id}`;
}

let cached: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN, GOOGLE_DRIVE_FOLDER_ID } = env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN || !GOOGLE_DRIVE_FOLDER_ID) {
    throw new AppError(503, "File storage is not connected yet (run: npm run drive:setup).");
  }
  if (cached && cached.expiresAt > Date.now()) return cached.token;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      refresh_token: GOOGLE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const body = (await res.json()) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !body.access_token) {
    logger.error("Google sign-in failed", { status: res.status, error: body.error });
    throw new AppError(502, "Google Drive sign-in failed (run: npm run drive:setup).");
  }
  cached = {
    token: body.access_token,
    // Renew a minute early.
    expiresAt: Date.now() + ((body.expires_in ?? 3600) - 60) * 1000,
  };
  return cached.token;
}

async function call(url: string, init: RequestInit = {}): Promise<Response> {
  const token = await accessToken();
  return fetch(url, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } });
}

async function expectOk(res: Response, action: string): Promise<Response> {
  if (!res.ok) {
    logger.error(`Google Drive: ${action} failed`, { status: res.status, body: await res.text() });
    throw new AppError(502, `Google Drive could not ${action}. Please try again.`);
  }
  return res;
}

/**
 * A one-off URL the browser can PUT the file to. `origin` must be the site the
 * browser uploads from, or Google rejects the cross-origin request.
 */
export async function createUploadSession(
  file: { name: string; mimeType: string; size: number },
  origin: string,
): Promise<string> {
  const res = await expectOk(
    await call(`${UPLOAD_URL}?uploadType=resumable&fields=id`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": file.mimeType,
        "X-Upload-Content-Length": String(file.size),
        Origin: origin,
      },
      body: JSON.stringify({ name: file.name, parents: [env.GOOGLE_DRIVE_FOLDER_ID] }),
    }),
    "start the upload",
  );
  const location = res.headers.get("location");
  if (!location) throw new AppError(502, "Google Drive could not start the upload. Please try again.");
  return location;
}

export async function getFile(id: string): Promise<DriveFile | null> {
  const res = await call(`${API_URL}/${id}?fields=id,name,mimeType,size,parents,trashed`);
  if (res.status === 404) return null;
  await expectOk(res, "read the file");
  const body = (await res.json()) as Omit<DriveFile, "size"> & { size?: string };
  return { ...body, size: Number(body.size ?? 0), parents: body.parents ?? [] };
}

/** Anyone who has the link may view and download; nobody else may edit. */
export async function shareWithLink(id: string): Promise<void> {
  await expectOk(
    await call(`${API_URL}/${id}/permissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "reader", type: "anyone" }),
    }),
    "share the file",
  );
}

export async function trashFile(id: string): Promise<void> {
  await expectOk(
    await call(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trashed: true }),
    }),
    "remove the file",
  );
}
