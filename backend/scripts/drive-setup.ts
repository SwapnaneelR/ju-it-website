/**
 * Connect a Google account for attachment storage: `npm run drive:setup`.
 *
 * Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (a "Desktop app" OAuth
 * client) in .env. Opens a consent page, then writes GOOGLE_REFRESH_TOKEN and
 * GOOGLE_DRIVE_FOLDER_ID to .env without printing them. Run it again to switch
 * to another account.
 */
import "dotenv/config";
import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

const SCOPE = "https://www.googleapis.com/auth/drive.file";
const FOLDER_NAME = "JU IT Notices";

const clientId = process.env["GOOGLE_CLIENT_ID"] ?? "";
const clientSecret = process.env["GOOGLE_CLIENT_SECRET"] ?? "";

function openBrowser(url: string): void {
  const [command, args] =
    process.platform === "win32"
      ? ["rundll32", ["url.dll,FileProtocolHandler", url]]
      : [process.platform === "darwin" ? "open" : "xdg-open", [url]];
  spawn(command as string, args as string[], { stdio: "ignore", detached: true })
    .on("error", () => {})
    .unref();
}

function waitForCode(state: string, challenge: string): Promise<{ code: string; redirectUri: string }> {
  return new Promise((resolve, reject) => {
    let redirectUri = "";
    const server = createServer((req, res) => {
      const url = new URL(req.url ?? "/", redirectUri);
      if (url.searchParams.get("state") !== state) {
        res.writeHead(404).end();
        return;
      }
      const code = url.searchParams.get("code");
      res.end(code ? "Connected. You can close this tab." : "Not connected. You can close this tab.");
      server.close();
      clearTimeout(timer);
      if (code) resolve({ code, redirectUri });
      else reject(new Error(`Google returned: ${url.searchParams.get("error")}`));
    });
    const timer = setTimeout(() => {
      server.close();
      reject(new Error("Timed out waiting for the browser."));
    }, 5 * 60_000);
    server.listen(0, "127.0.0.1", () => {
      redirectUri = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
      const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      auth.search = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "code",
        scope: SCOPE,
        access_type: "offline",
        prompt: "consent",
        state,
        code_challenge: challenge,
        code_challenge_method: "S256",
      }).toString();
      console.log(`Opening your browser. If nothing opens, visit:\n\n${auth}\n`);
      openBrowser(auth.toString());
    });
  });
}

async function createFolder(accessToken: string): Promise<string> {
  const headers = { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" };
  const current = process.env["GOOGLE_DRIVE_FOLDER_ID"];
  if (current) {
    const res = await fetch(`https://www.googleapis.com/drive/v3/files/${current}?fields=trashed`, { headers });
    if (res.ok && !((await res.json()) as { trashed: boolean }).trashed) return current;
  }
  const res = await fetch("https://www.googleapis.com/drive/v3/files?fields=id", {
    method: "POST",
    headers,
    body: JSON.stringify({ name: FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" }),
  });
  if (!res.ok) throw new Error(`Could not create the folder (HTTP ${res.status}): ${await res.text()}`);
  return ((await res.json()) as { id: string }).id;
}

function saveToEnv(values: Record<string, string>): void {
  let text = readFileSync(".env", "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  for (const [key, value] of Object.entries(values)) {
    const line = `${key}=${value}`;
    const pattern = new RegExp(`^${key}=.*?(?=\\r?$)`, "m");
    if (pattern.test(text)) text = text.replace(pattern, () => line);
    else text += `${text.endsWith("\n") || !text ? "" : eol}${line}${eol}`;
  }
  writeFileSync(".env", text);
}

async function main(): Promise<void> {
  if (!clientId || !clientSecret) {
    throw new Error("Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to backend/.env first.");
  }
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const { code, redirectUri } = await waitForCode(randomBytes(16).toString("hex"), challenge);

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      code_verifier: verifier,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const tokens = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    scope?: string;
    error?: string;
  };
  if (!tokens.access_token || !tokens.refresh_token) {
    throw new Error(`Google did not return a token (${tokens.error ?? res.status}).`);
  }
  if (!tokens.scope?.includes(SCOPE)) {
    throw new Error("Drive access was not granted. Run again and tick the Drive permission.");
  }

  saveToEnv({
    GOOGLE_REFRESH_TOKEN: tokens.refresh_token,
    GOOGLE_DRIVE_FOLDER_ID: await createFolder(tokens.access_token),
  });
  console.log(`Connected. Files will be stored in the "${FOLDER_NAME}" folder.`);
  console.log("Next: npm run drive:check");
}

main().catch((err: Error) => {
  console.error(err.message);
  process.exit(1);
});
