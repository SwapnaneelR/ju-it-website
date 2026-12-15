export interface MagazineVolume {
  id: string;
  number: number;
  label: string;
  available: boolean;
  pages: string[];
}

export const MAGAZINE_TITLE = "The Scholastic Estuary";
export const MAGAZINE_SUBTITLE =
  "Annual e-magazine of the Department of Information Technology, Jadavpur University.";

export function buildMagazinePagePaths(
  volumeId: string,
  pageCount: number,
): string[] {
  if (pageCount <= 0 || !Number.isInteger(pageCount)) {
    return [];
  }

  return Array.from({ length: pageCount }, (_, index) => {
    const pageNumber = String(index + 1).padStart(2, "0");
    return `/magazines/${volumeId}/Page${pageNumber}.jpeg`;
  });
}

export const MAGAZINE_VOLUMES: readonly MagazineVolume[] = [
  {
    id: "volume1",
    number: 1,
    label: "Volume 1",
    available: false,
    pages: [],
  },
  {
    id: "volume2",
    number: 2,
    label: "Volume 2",
    available: false,
    pages: [],
  },
  {
    id: "volume3",
    number: 3,
    label: "Volume 3",
    available: false,
    pages: [],
  },
  {
    id: "volume4",
    number: 4,
    label: "Volume 4",
    available: false,
    pages: [],
  },
  {
    id: "volume5",
    number: 5,
    label: "Volume 5",
    available: true,
    pages: buildMagazinePagePaths("volume5", 48),
  },
  {
    id: "volume6",
    number: 6,
    label: "Volume 6",
    available: true,
    pages: buildMagazinePagePaths("volume6", 45),
  },
];

export const DEFAULT_MAGAZINE_VOLUME_ID = "volume6";

export function getMagazineVolume(id?: string | null): MagazineVolume {
  if (id) {
    const match = MAGAZINE_VOLUMES.find((volume) => volume.id === id);
    if (match) {
      return match;
    }
  }

  return (
    MAGAZINE_VOLUMES.find((volume) => volume.id === DEFAULT_MAGAZINE_VOLUME_ID) ??
    MAGAZINE_VOLUMES[MAGAZINE_VOLUMES.length - 1]
  );
}
