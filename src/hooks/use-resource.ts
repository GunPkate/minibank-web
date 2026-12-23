"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface Resource<T> {
  data?: T;
  error?: unknown;
  reload: () => void;
}

/**
 * Loads once, and again on reload(). A reload keeps the old data on screen.
 * `load` must be a stable function.
 */
export function useResource<T>(load: () => Promise<T>): Resource<T> {
  const [state, setState] = useState<{ data?: T; error?: unknown }>({});
  const latest = useRef(0);

  const start = useCallback(() => {
    const mine = ++latest.current;
    // An older answer never replaces a newer one
    load().then(
      (data) => mine === latest.current && setState({ data }),
      (error: unknown) =>
        mine === latest.current && setState((old) => ({ ...old, error })),
    );
  }, [load]);

  const reload = useCallback(() => {
    setState((old) => ({ data: old.data }));
    start();
  }, [start]);

  useEffect(start, [start]);

  return useMemo(() => ({ ...state, reload }), [state, reload]);
}
