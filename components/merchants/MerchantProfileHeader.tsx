import Link from "next/link";
import type { Merchant } from "@/lib/data";
import { isPayoutSchedule } from "@/lib/domain";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PAYOUT_SCHEDULE_COPY } from "./payoutSchedules";
import styles from "./Merchant.module.css";

export function MerchantProfileHeader({ merchant }: { merchant: Merchant }) {
  const scheduleLabel = isPayoutSchedule(merchant.payoutSchedule)
    ? PAYOUT_SCHEDULE_COPY[merchant.payoutSchedule].label
    : merchant.payoutSchedule;

  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={styles.breadcrumb}>
          <li>
            <Link href="/">Dashboard</Link>
            <Icon name="chevronRight" size={14} />
          </li>
          <li>
            Merchants
            <Icon name="chevronRight" size={14} />
          </li>
          <li aria-current="page">{merchant.name}</li>
        </ol>
      </nav>

      <header className={styles.profile}>
        <div className={styles.profileBody}>
          <div className={styles.identity}>
            <Avatar name={merchant.name} seed={merchant.id} size={56} />
            <div className={styles.identityText}>
              <div className={styles.nameRow}>
                <h1 className={styles.name}>{merchant.name}</h1>
                <StatusBadge status={merchant.status} />
                <StatusBadge status={merchant.riskRating} />
              </div>
              <div className={styles.contact}>
                <span className={styles.contactItem}>
                  <Icon name="user" size={14} />
                  {merchant.contact.owner}
                </span>
                <span className={styles.contactItem}>
                  <Icon name="mail" size={14} />
                  <a href={`mailto:${merchant.contact.email}`}>{merchant.contact.email}</a>
                </span>
                <code>{merchant.id}</code>
              </div>
            </div>
          </div>

          <span className={styles.scheduleChip}>
            <Icon name="calendar" size={16} />
            {scheduleLabel} payouts
          </span>
        </div>
      </header>
    </>
  );
}
