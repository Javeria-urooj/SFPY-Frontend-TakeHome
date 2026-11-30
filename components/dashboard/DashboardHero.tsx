import clsx from "clsx";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import ui from "@/components/ui/ui.module.css";
import styles from "./Dashboard.module.css";

interface DashboardHeroProps {
  merchantCount: number;
  needsAttention: number;
  openDisputes: number;
}

export function DashboardHero({ merchantCount, needsAttention, openDisputes }: DashboardHeroProps) {
  const summary = [
    { label: "Merchants", value: merchantCount, tone: styles.markNeutral },
    { label: "Need attention", value: needsAttention, tone: styles.markWarn },
    { label: "Open disputes", value: openDisputes, tone: styles.markBad }
  ];

  return (
    <section className={styles.hero} aria-labelledby="dashboard-title">
      <div className={styles.heroMain}>
        <div className={styles.heroText}>
          <span className={styles.heroEyebrow}>
            <Icon name="sparkle" size={13} />
            Success operations
          </span>
          <h1 id="dashboard-title" className={ui.pageTitle}>
            Merchant Snapshot
          </h1>
          <p className={styles.heroDescription}>
            Assess merchant health, track pending payouts, and triage transactions in one place.
          </p>
        </div>

        <div className={styles.heroActions}>
          <a href="#transactions" className={clsx(ui.button, styles.heroSecondary)}>
            <Icon name="receipt" size={15} />
            Transactions
          </a>
          <Link href="/disputes" className={clsx(ui.button, styles.heroPrimary)}>
            Review disputes
            <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      </div>

      <dl className={styles.summary}>
        {summary.map((item) => (
          <div key={item.label} className={styles.summaryItem}>
            <dt>
              <span className={clsx(styles.mark, item.tone)} aria-hidden="true" />
              {item.label}
            </dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
