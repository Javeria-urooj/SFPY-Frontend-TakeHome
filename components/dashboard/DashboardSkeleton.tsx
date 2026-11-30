import {
  FieldSkeleton,
  ListSkeleton,
  LoadingRegion,
  MetricStripSkeleton,
  PanelSkeleton,
  Skeleton,
  TableSkeleton
} from "@/components/ui/Skeleton";
import ui from "@/components/ui/ui.module.css";
import styles from "./Dashboard.module.css";

function HeroSkeleton() {
  return (
    <div className={styles.hero} aria-hidden="true">
      <div className={styles.heroMain}>
        <div className={styles.heroText}>
          <Skeleton tone="ink" width={150} height={11} />
          <Skeleton tone="ink" width={280} height={30} />
          <Skeleton tone="ink" width={420} height={13} />
        </div>
        <div className={styles.heroActions}>
          <Skeleton tone="ink" width={130} height={38} radius={10} />
          <Skeleton tone="ink" width={150} height={38} radius={10} />
        </div>
      </div>
      <div className={styles.summary}>
        {[110, 130, 120].map((width) => (
          <div key={width} className={styles.summaryItem}>
            <Skeleton tone="ink" width={width} height={14} />
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionsSkeleton() {
  return (
    <PanelSkeleton action>
      <div className={ui.filters}>
        <FieldSkeleton labelWidth={50} />
        <FieldSkeleton labelWidth={44} />
        <FieldSkeleton labelWidth={60} />
      </div>
      <TableSkeleton rows={5} columns={6} />
      <div className={ui.pagination}>
        <Skeleton width={180} height={12} />
        <Skeleton width={170} height={34} radius={10} />
      </div>
    </PanelSkeleton>
  );
}

export function DashboardSkeleton() {
  return (
    <LoadingRegion label="Loading dashboard">
      <HeroSkeleton />
      <MetricStripSkeleton />
      <div className={ui.splitEven}>
        <PanelSkeleton>
          <FieldSkeleton labelWidth={100} />
          <Skeleton height={64} radius={10} />
          <ListSkeleton rows={2} avatar={26} />
        </PanelSkeleton>
        <PanelSkeleton>
          <ListSkeleton rows={4} />
        </PanelSkeleton>
      </div>
      <TransactionsSkeleton />
    </LoadingRegion>
  );
}
