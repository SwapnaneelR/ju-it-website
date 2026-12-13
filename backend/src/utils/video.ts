/** Only links the site can play: a YouTube video or a Google Drive file. */
export function isSupportedVideoUrl(value: string): boolean {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;

  const host = url.hostname.replace(/^(www|m)\./, "");
  if (host === "youtu.be") return /^\/[\w-]{11}$/.test(url.pathname);
  if (host === "youtube.com") {
    if (url.pathname === "/watch") return /^[\w-]{11}$/.test(url.searchParams.get("v") ?? "");
    return /^\/(live|embed|shorts)\/[\w-]{11}$/.test(url.pathname);
  }
  return host === "drive.google.com" && /^\/file\/d\/[\w-]+(\/|$)/.test(url.pathname);
}
