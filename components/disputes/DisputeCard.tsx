import clsx from "clsx";
import Link from "next/link";
import type { Dispute, Merchant } from "@/lib/data";
import { DISPUTE_STATUSES, type DisputeStatus } from "@/lib/domain";
import { formatDate, titleCase } from "@/lib/format";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { StatusBadge } from "@/components/ui/StatusBadge";
import ui from "@/components/ui/ui.module.css";
import styles from "./Disputes.module.css";

interface DisputeCardProps {
  dispute: Dispute;
  merchant?: Merchant;
  pending: boolean;
  onStatusChange: (status: DisputeStatus) => void;
}

export function DisputeCard({ dispute, merchant, pending, onStatusChange }: DisputeCardProps) {
  const merchantName = merchant?.name ?? dispute.merchantId;

  return (
    <article
      className={clsx(styles.card, styles[`tone_${dispute.status}`])}
      aria-labelledby={`${dispute.id}-reason`}
      aria-busy={pending}
    >
      <div className={styles.cardTop}>
        <Link href={`/merchants/${dispute.merchantId}`} className={styles.merchant}>
          <Avatar name={merchantName} seed={dispute.merchantId} size={24} />
          {merchantName}
        </Link>
        <StatusBadge status={dispute.status} plain />
      </div>

      <div>
        <h3 id={`${dispute.id}-reason`} className={styles.reason}>
          {dispute.reason}
        </h3>
        <div className={styles.ids}>
          <code>{dispute.id}</code>
          <code>{dispute.transactionId}</code>
        </div>
      </div>

      <dl className={styles.timeline}>
        <div className={styles.step}>
          <dt>
            <Icon name="clock" size={12} />
            Opened
          </dt>
          <dd>{formatDate(dispute.openedAt)}</dd>
        </div>
        <div className={clsx(styles.step, !dispute.resolvedAt && styles.pendingStep)}>
          <dt>
            <Icon name="check" size={12} />
            Resolved
          </dt>
          <dd>{dispute.resolvedAt ? formatDate(dispute.resolvedAt) : "Awaiting outcome"}</dd>
        </div>
      </dl>

      <div className={styles.actions} role="group" aria-label={`Set status for ${dispute.id}`}>
        <span className={styles.actionsLabel}>
          Set status
          {/* Reserved slot so the spinner never shifts layout */}
          <span className={styles.savingSlot} aria-live="polite">
            {pending ? <Spinner size={12} label="Saving" /> : null}
          </span>
        </span>
        <div className={clsx(ui.buttonGroup, pending && styles.locked)}>
          {DISPUTE_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              className={ui.groupButton}
              aria-pressed={dispute.status === status}
              aria-disabled={pending}
              onClick={() => {
                if (!pending && status !== dispute.status) onStatusChange(status);
              }}
            >
              {titleCase(status)}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
