/** Turn a stored YouTube or Drive link into the addresses the player needs. */
export interface VideoSource {
  provider: "YouTube" | "Drive";
  thumbnail: string;
  embed: string;
}

export function videoSource(value: string): VideoSource | null {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const drive = url.hostname === "drive.google.com" && url.pathname.match(/^\/file\/d\/([\w-]+)/);
  if (drive) {
    return {
      provider: "Drive",
      thumbnail: `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w640`,
      embed: `https://drive.google.com/file/d/${drive[1]}/preview`,
    };
  }

  const id =
    url.hostname === "youtu.be"
      ? url.pathname.slice(1)
      : (url.searchParams.get("v") ?? url.pathname.match(/^\/(?:live|embed|shorts)\/([\w-]{11})/)?.[1]);
  if (!id || !/^[\w-]{11}$/.test(id)) return null;

  return {
    provider: "YouTube",
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
  };
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatLectureDate = (date: string) => dateFormatter.format(new Date(date));
