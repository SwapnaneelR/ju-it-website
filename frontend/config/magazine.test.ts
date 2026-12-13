import { describe, expect, it } from "vitest";
import {
  buildMagazinePagePaths,
  DEFAULT_MAGAZINE_VOLUME_ID,
  getMagazineVolume,
  MAGAZINE_VOLUMES,
} from "./magazine";

describe("magazine config", () => {
  it("defines 6 volumes with Volume 6 as default and available", () => {
    expect(MAGAZINE_VOLUMES).toHaveLength(6);
    expect(DEFAULT_MAGAZINE_VOLUME_ID).toBe("volume6");

    const defaultVolume = getMagazineVolume();
    expect(defaultVolume.id).toBe("volume6");
    expect(defaultVolume.available).toBe(true);
    expect(defaultVolume.pages).toHaveLength(45);
    expect(defaultVolume.pages[0]).toBe("/magazines/volume6/Page01.jpeg");
    expect(defaultVolume.pages[44]).toBe("/magazines/volume6/Page45.jpeg");
  });

  it("falls back to the default volume for unknown or empty ids", () => {
    expect(getMagazineVolume(undefined).id).toBe("volume6");
    expect(getMagazineVolume(null).id).toBe("volume6");
    expect(getMagazineVolume("volume99").id).toBe("volume6");
  });

  it("returns matching volume when a valid id is provided", () => {
    const vol1 = getMagazineVolume("volume1");
    expect(vol1.id).toBe("volume1");
    expect(vol1.available).toBe(false);
    expect(vol1.pages).toEqual([]);
  });

  it("builds zero-padded page paths and handles invalid counts", () => {
    expect(buildMagazinePagePaths("volume2", 3)).toEqual([
      "/magazines/volume2/Page01.jpeg",
      "/magazines/volume2/Page02.jpeg",
      "/magazines/volume2/Page03.jpeg",
    ]);
    expect(buildMagazinePagePaths("volume2", 0)).toEqual([]);
    expect(buildMagazinePagePaths("volume2", -5)).toEqual([]);
    expect(buildMagazinePagePaths("volume2", 1.5)).toEqual([]);
  });
});
