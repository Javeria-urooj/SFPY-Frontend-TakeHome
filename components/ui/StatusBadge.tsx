import clsx from "clsx";
import { titleCase } from "@/lib/format";
import styles from "./StatusBadge.module.css";

type Tone = "success" | "warning" | "danger" | "primary" | "neutral";

const STATUS_TONE: Record<string, Tone> = {
  active: "success",
  succeeded: "success",
  won: "success",
  low: "success",
  watch: "warning",
  pending: "warning",
  investigating: "warning",
  manual_review: "warning",
  medium: "warning",
  new: "primary",
  suspended: "danger",
  failed: "danger",
  lost: "danger",
  high: "danger",
  refunded: "neutral"
};

interface StatusBadgeProps {
  status: string;
  plain?: boolean;
}

const RISK_LABELS = new Set(["low", "medium", "high"]);

export function StatusBadge({ status, plain = false }: StatusBadgeProps) {
  const tone = STATUS_TONE[status] ?? "neutral";
  const label = RISK_LABELS.has(status) ? `${titleCase(status)} risk` : titleCase(status);

  return (
    <span className={clsx(styles.badge, styles[tone], plain && styles.plain)}>
      <span className={styles.dot} aria-hidden />
      {label}
    </span>
  );
}
