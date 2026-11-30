import clsx from "clsx";
import Link from "next/link";
import type { Dispute } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { EmptyState } from "@/components/ui/Feedback";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import ui from "@/components/ui/ui.module.css";
import styles from "./Merchant.module.css";

export function RelatedDisputes({ disputes }: { disputes: Dispute[] }) {
  return (
    <Panel
      title="Related disputes"
      description="Status changes are made on the disputes board."
      icon="shield"
      actions={
        <Link className={clsx(ui.button, ui.buttonSecondary)} href="/disputes">
          Manage disputes
          <Icon name="arrowRight" size={16} />
        </Link>
      }
    >
      {disputes.length === 0 ? (
        <EmptyState icon="check" title="No disputes on file" description="Clean record so far." />
      ) : (
        <ul className={styles.disputeList}>
          {disputes.map((dispute) => (
            <li key={dispute.id} className={styles.disputeRow}>
              <span className={styles.disputeTitle}>
                {dispute.reason}
                <span className={styles.disputeMeta}>
                  {dispute.id} · Txn {dispute.transactionId} ·{" "}
                  {dispute.resolvedAt
                    ? `Resolved ${formatShortDate(dispute.resolvedAt)}`
                    : `Opened ${formatShortDate(dispute.openedAt)}`}
                </span>
              </span>
              <StatusBadge status={dispute.status} />
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
