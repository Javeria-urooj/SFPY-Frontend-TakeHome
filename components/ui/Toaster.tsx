"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useToastStore, type Toast } from "@/store/useToastStore";
import { Icon, type IconName } from "./Icon";
import styles from "./Toaster.module.css";

const DURATION_MS = { success: 3500, info: 4000, danger: 6000 } as const;
const ICONS: Record<Toast["tone"], IconName> = { success: "check", info: "sparkle", danger: "alert" };

function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToastStore((state) => state.dismiss);
  const [paused, setPaused] = useState(false);
  const remaining = useRef<number>(DURATION_MS[toast.tone]);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    if (paused) return;
    startedAt.current = Date.now();
    const timer = window.setTimeout(() => dismiss(toast.id), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [paused, dismiss, toast.id]);

  return (
    <li
      className={clsx(styles.toast, styles[toast.tone])}
      role={toast.tone === "danger" ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className={styles.icon}>
        <Icon name={ICONS[toast.tone]} size={16} />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{toast.title}</p>
        {toast.description ? <p className={styles.description}>{toast.description}</p> : null}
      </div>
      <button type="button" className={styles.close} onClick={() => dismiss(toast.id)} aria-label="Dismiss notification">
        <Icon name="close" size={14} />
      </button>
      <span
        className={styles.progress}
        style={{ animationDuration: `${DURATION_MS[toast.tone]}ms`, animationPlayState: paused ? "paused" : "running" }}
        aria-hidden="true"
      />
    </li>
  );
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <ol className={styles.viewport} aria-label="Notifications">
      {toasts.map((item) => (
        <ToastItem key={item.id} toast={item} />
      ))}
    </ol>
  );
}
