"use client";

import { useCallback, useEffect, useState } from "react";

/** Load a list from the API. `load` must be a stable function. */
export function useList<T>(load: () => Promise<T[]>) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState<{ items: T[] | null; error: string }>({ items: null, error: "" });

  useEffect(() => {
    let cancelled = false;
    load()
      .then((items) => {
        if (!cancelled) setResult({ items, error: "" });
      })
      .catch((err: Error) => {
        const error = err instanceof TypeError ? "Could not reach the server." : err.message;
        if (!cancelled) setResult((prev) => ({ items: prev.items, error }));
      });
    return () => {
      cancelled = true;
    };
  }, [load, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return { ...result, reload };
}
