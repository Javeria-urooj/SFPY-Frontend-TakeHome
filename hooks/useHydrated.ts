"use client";

import { useEffect, useState } from "react";

/**
 * True once the component has mounted on the client. Use it to gate UI that depends on
 * persisted (localStorage) state so server and first client render match.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
