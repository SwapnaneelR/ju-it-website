import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  getCurrentTheme,
  getStoredTheme,
  getSystemTheme,
  isTheme,
  nextTheme,
  resolveTheme,
  storeTheme,
  THEME_STORAGE_KEY,
} from "./theme";

function mockSystemTheme(matchesLight: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matchesLight,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

describe("theme helpers", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    mockSystemTheme(false);
  });

  afterEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it("recognizes only dark and light as valid themes", () => {
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("light")).toBe(true);
    expect(isTheme("system")).toBe(false);
    expect(isTheme(null)).toBe(false);
    expect(isTheme(undefined)).toBe(false);
  });

  it("flips between themes", () => {
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
  });

  it("reads a stored theme and ignores invalid values", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    expect(getStoredTheme()).toBe("light");

    window.localStorage.setItem(THEME_STORAGE_KEY, "purple");
    expect(getStoredTheme()).toBeNull();
  });

  it("falls back to the system preference when nothing is stored", () => {
    mockSystemTheme(true);
    expect(getSystemTheme()).toBe("light");
    expect(resolveTheme()).toBe("light");

    mockSystemTheme(false);
    expect(getSystemTheme()).toBe("dark");
    expect(resolveTheme()).toBe("dark");
  });

  it("prefers the stored theme over the system preference", () => {
    mockSystemTheme(true);
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    expect(resolveTheme()).toBe("dark");
  });

  it("defaults to dark when storage throws", () => {
    const getItem = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });

    expect(getStoredTheme()).toBeNull();
    getItem.mockRestore();
  });

  it("applies and reads the theme from the document element", () => {
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(getCurrentTheme()).toBe("light");

    applyTheme("dark");
    expect(getCurrentTheme()).toBe("dark");
  });

  it("falls back to the resolved theme when the document has no attribute", () => {
    mockSystemTheme(true);
    expect(getCurrentTheme()).toBe("light");
  });

  it("persists the theme", () => {
    storeTheme("light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("does not throw when writing to storage fails", () => {
    const setItem = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });

    expect(() => storeTheme("light")).not.toThrow();
    setItem.mockRestore();
  });
});
