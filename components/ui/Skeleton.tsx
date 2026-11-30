import clsx from "clsx";
import ui from "./ui.module.css";
import styles from "./Skeleton.module.css";

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  /** Use "ink" on the dark hero/profile surfaces. */
  tone?: "default" | "ink";
  className?: string;
}

export function Skeleton({ width = "100%", height = 12, radius, tone = "default", className }: SkeletonProps) {
  return (
    <span
      className={clsx(styles.block, tone === "ink" && styles.ink, className)}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function LoadingRegion({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.region} role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

export function MetricStripSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={ui.metrics} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={styles.metric}>
          <div className={styles.row}>
            <Skeleton width="45%" height={12} />
            <Skeleton width={34} height={34} radius={9} />
          </div>
          <Skeleton width="65%" height={26} />
          <Skeleton width="80%" height={11} />
        </div>
      ))}
    </div>
  );
}

export function PanelSkeleton({ children, action = false }: { children: React.ReactNode; action?: boolean }) {
  return (
    <div className={ui.panel} aria-hidden="true">
      <div className={ui.panelHeader}>
        <div className={ui.panelTitleGroup}>
          <Skeleton width={32} height={32} radius={9} />
          <div className={styles.headerText}>
            <Skeleton width={150} height={14} />
            <Skeleton width={240} height={11} />
          </div>
        </div>
        {action ? <Skeleton width={112} height={38} radius={10} /> : null}
      </div>
      {children}
    </div>
  );
}

export function TableSkeleton({ rows = 5, columns = 5 }: { rows?: number; columns?: number }) {
  return (
    <div className={styles.table} aria-hidden="true">
      <div className={styles.tableHead}>
        {Array.from({ length: columns }, (_, index) => (
          <Skeleton key={index} width="55%" height={10} />
        ))}
      </div>
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className={styles.tableRow}>
          {Array.from({ length: columns }, (_, col) => (
            <Skeleton key={col} width={col === columns - 1 ? "60%" : `${70 - ((row + col) % 3) * 12}%`} height={12} />
          ))}
        </div>
      ))}
    </div>
  );
}

export function ListSkeleton({ rows = 4, avatar = 34 }: { rows?: number; avatar?: number }) {
  return (
    <div className={styles.list} aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className={clsx(styles.listRow, !avatar && styles.listRowPlain)}>
          {avatar ? <Skeleton width={avatar} height={avatar} radius="28%" /> : null}
          <div className={styles.listText}>
            <Skeleton width={`${55 - (index % 2) * 15}%`} height={13} />
            <Skeleton width="85%" height={5} />
          </div>
          <div className={styles.listMeta}>
            <Skeleton width={64} height={13} />
            <Skeleton width={44} height={10} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FieldSkeleton({ labelWidth = 80 }: { labelWidth?: number }) {
  return (
    <div className={styles.field} aria-hidden="true">
      <Skeleton width={labelWidth} height={10} />
      <Skeleton height={40} radius={10} />
    </div>
  );
}
