import {
  ListSkeleton,
  LoadingRegion,
  MetricStripSkeleton,
  PanelSkeleton,
  Skeleton,
  TableSkeleton
} from "@/components/ui/Skeleton";
import ui from "@/components/ui/ui.module.css";
import styles from "./Merchant.module.css";

export function MerchantDetailSkeleton() {
  return (
    <LoadingRegion label="Loading merchant profile">
      <Skeleton width={260} height={12} />

      <div className={styles.profile} aria-hidden="true">
        <div className={styles.profileBody}>
          <div className={styles.identity}>
            <Skeleton tone="ink" width={56} height={56} radius="28%" />
            <div className={styles.identityText}>
              <Skeleton tone="ink" width={240} height={26} />
              <Skeleton tone="ink" width={320} height={12} />
            </div>
          </div>
          <Skeleton tone="ink" width={140} height={36} radius={10} />
        </div>
      </div>

      <MetricStripSkeleton />

      <div className={ui.split}>
        <div className={ui.stack}>
          <PanelSkeleton>
            <TableSkeleton rows={3} columns={5} />
          </PanelSkeleton>
          <PanelSkeleton action>
            <ListSkeleton rows={2} avatar={0} />
          </PanelSkeleton>
        </div>
        <div className={ui.stack}>
          <PanelSkeleton>
            <Skeleton height={248} radius={10} />
            <Skeleton height={38} radius={10} />
          </PanelSkeleton>
          <PanelSkeleton>
            <ListSkeleton rows={4} avatar={0} />
          </PanelSkeleton>
        </div>
      </div>
    </LoadingRegion>
  );
}
