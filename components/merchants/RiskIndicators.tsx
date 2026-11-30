import clsx from "clsx";
import type { Dispute, Merchant, Transaction } from "@/lib/data";
import { formatPercent } from "@/lib/format";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import styles from "./Merchant.module.css";

type Level = "good" | "warn" | "bad";

interface Indicator {
  label: string;
  icon: IconName;
  value: React.ReactNode;
  level?: Level;
}

interface RiskIndicatorsProps {
  merchant: Merchant;
  transactions: Transaction[];
  disputes: Dispute[];
}

function buildIndicators({ merchant, transactions, disputes }: RiskIndicatorsProps): Indicator[] {
  const flagged = transactions.filter((t) => t.status === "failed" || t.status === "manual_review");
  const disputeRate = transactions.length ? disputes.length / transactions.length : 0;
  const lost = disputes.filter((d) => d.status === "lost").length;
  const growth = merchant.monthlyGrowth;

  return [
    { label: "Risk rating", icon: "shield", value: <StatusBadge status={merchant.riskRating} /> },
    { label: "Account status", icon: "store", value: <StatusBadge status={merchant.status} /> },
    {
      label: "Failed / manual review",
      icon: "alert",
      value: `${flagged.length} of ${transactions.length}`,
      level: flagged.length === 0 ? "good" : flagged.length > 1 ? "bad" : "warn"
    },
    {
      label: "Dispute rate",
      icon: "receipt",
      value: `${Math.round(disputeRate * 100)}%`,
      level: disputeRate === 0 ? "good" : disputeRate >= 0.5 ? "bad" : "warn"
    },
    { label: "Disputes lost", icon: "trendDown", value: lost, level: lost === 0 ? "good" : "bad" },
    {
      label: "Monthly growth",
      icon: growth < 0 ? "trendDown" : "trendUp",
      value: formatPercent(growth),
      level: growth > 0 ? "good" : growth < -0.1 ? "bad" : "warn"
    }
  ];
}

export function RiskIndicators(props: RiskIndicatorsProps) {
  return (
    <Panel title="Risk indicators" description="Signals from recent activity." icon="alert">
      <ul className={styles.riskList}>
        {buildIndicators(props).map((indicator) => (
          <li key={indicator.label} className={styles.riskItem}>
            <span className={styles.riskLabel}>
              <Icon name={indicator.icon} size={16} />
              {indicator.label}
            </span>
            <span className={clsx(styles.riskValue, indicator.level && styles[indicator.level])}>
              {indicator.value}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
