import { LoadingRegion, MetricStripSkeleton, PanelSkeleton, Skeleton } from "@/components/ui/Skeleton";
import styles from "./Disputes.module.css";

function DisputeCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={styles.cardTop}>
        <Skeleton width={130} height={14} />
        <Skeleton width={70} height={22} radius={6} />
      </div>
      <div className={styles.ids}>
        <Skeleton width="70%" height={16} />
      </div>
      <Skeleton width={150} height={20} />
      <div className={styles.timeline}>
        <Skeleton width="80%" height={28} />
        <Skeleton width="80%" height={28} />
      </div>
      <Skeleton height={34} radius={10} />
    </div>
  );
}

function DisputeGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className={styles.grid}>
      {Array.from({ length: count }, (_, index) => (
        <DisputeCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function DisputeBoardSkeleton() {
  return (
    <LoadingRegion label="Loading disputes">
      <MetricStripSkeleton />
      <PanelSkeleton>
        <div className={styles.toolbar}>
          <Skeleton width="100%" height={36} />
          <Skeleton width={280} height={40} radius={10} />
        </div>
        <DisputeGridSkeleton />
      </PanelSkeleton>
    </LoadingRegion>
  );
}
