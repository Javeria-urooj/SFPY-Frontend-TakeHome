"use client";

import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import styles from "./TopLoader.module.css";

export function TopLoader() {
  const busy = useIsFetching() + useIsMutating() > 0;

  return (
    <div className={styles.track} data-active={busy} role="progressbar" aria-hidden={!busy} aria-label="Loading">
      <div className={styles.bar} />
    </div>
  );
}
