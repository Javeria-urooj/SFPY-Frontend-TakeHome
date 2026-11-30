import Link from "next/link";
import type { Merchant } from "@/lib/data";
import { formatCompactCurrency, formatPercent } from "@/lib/format";
import { Avatar } from "@/components/ui/Avatar";
import { Panel } from "@/components/ui/Panel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import styles from "./Dashboard.module.css";

const STATUS_PRIORITY: Record<string, number> = { suspended: 0, watch: 1, new: 2, active: 3 };

export function PortfolioHealth({ merchants }: { merchants: Merchant[] }) {
  const maxVolume = Math.max(1, ...merchants.map((merchant) => merchant.totalVolume));
  const sorted = [...merchants].sort(
    (a, b) => (STATUS_PRIORITY[a.status] ?? 9) - (STATUS_PRIORITY[b.status] ?? 9)
  );

  return (
    <Panel
      title="Portfolio health"
      description="Merchants needing attention are listed first."
      icon="store"
    >
      <ul className={styles.healthList}>
        {sorted.map((merchant) => {
          const share = Math.round((merchant.totalVolume / maxVolume) * 100);
          const growthClass =
            merchant.monthlyGrowth > 0 ? styles.up : merchant.monthlyGrowth < 0 ? styles.down : "";

          return (
            <li key={merchant.id}>
              <Link href={`/merchants/${merchant.id}`} className={styles.healthRow}>
                <Avatar name={merchant.name} seed={merchant.id} size={34} />
                <div className={styles.healthName}>
                  <span>{merchant.name}</span>
                  <StatusBadge status={merchant.status} />
                </div>
                <div
                  className={styles.bar}
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={share}
                  aria-label={`${merchant.name} volume relative to top merchant`}
                >
                  <div className={styles.barFill} style={{ width: `${share}%` }} />
                </div>
                <div className={styles.healthMeta}>
                  <span className={styles.healthVolume}>
                    {formatCompactCurrency(merchant.totalVolume)}
                  </span>
                  <span className={growthClass}>{formatPercent(merchant.monthlyGrowth)} MoM</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
