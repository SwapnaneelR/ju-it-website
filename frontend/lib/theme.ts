export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function nextTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}

export function getStoredTheme(): Theme | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): Theme {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "dark";
  }

  try {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function resolveTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function getCurrentTheme(): Theme {
  if (typeof document !== "undefined") {
    const attribute = document.documentElement.dataset.theme;

    if (isTheme(attribute)) {
      return attribute;
    }
  }

  return resolveTheme();
}

export function applyTheme(theme: Theme): void {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = theme;
}

export function storeTheme(theme: Theme): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, quota); theme still applies.
  }
}

type ThemeListener = () => void;

const listeners = new Set<ThemeListener>();

export function getThemeSnapshot(): Theme {
  return getCurrentTheme();
}

export function getServerThemeSnapshot(): Theme {
  return "dark";
}

export function notifyThemeChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeTheme(listener: ThemeListener): () => void {
  listeners.add(listener);

  const media = window.matchMedia("(prefers-color-scheme: light)");
  const onSystemChange = () => {
    if (getStoredTheme() !== null) {
      return;
    }

    applyTheme(getSystemTheme());
    notifyThemeChange();
  };

  media.addEventListener("change", onSystemChange);

  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
  };
}

export function setTheme(theme: Theme): void {
  applyTheme(theme);
  storeTheme(theme);
  notifyThemeChange();
}
