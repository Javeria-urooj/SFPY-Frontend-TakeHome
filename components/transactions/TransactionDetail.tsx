"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import type { Dispute, Merchant, Transaction } from "@/lib/data";
import { formatCurrency, formatDate, titleCase } from "@/lib/format";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import styles from "./TransactionDetail.module.css";

const STATUS_MEANING: Record<string, string> = {
  succeeded: "Captured successfully and queued for the next payout.",
  pending: "Authorised, awaiting settlement from the card network.",
  failed: "Declined by the issuer — the cardholder was not charged.",
  refunded: "Funds were returned to the cardholder.",
  manual_review: "Held by risk checks until an operator approves it."
};

interface TransactionDetailProps {
  transaction: Transaction;
  merchant?: Merchant;
  dispute?: Dispute;
}

function CopyId({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={styles.copy}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable (insecure context) — ignore */
        }
      }}
      aria-label={copied ? "Copied" : `Copy ${value}`}
    >
      <code>{value}</code>
      <Icon name={copied ? "check" : "copy"} size={14} />
    </button>
  );
}

export function TransactionDetail({ transaction, merchant, dispute }: TransactionDetailProps) {
  const merchantName = merchant?.name ?? transaction.merchantId;

  return (
    <div className={styles.detail}>
      <section className={clsx(styles.summary, styles[`tone_${transaction.status}`])}>
        <span className={styles.summaryLabel}>Amount</span>
        <span className={styles.amount}>{formatCurrency(transaction.amount, transaction.currency)}</span>
        <StatusBadge status={transaction.status} />
        <p className={styles.meaning}>{STATUS_MEANING[transaction.status] ?? titleCase(transaction.status)}</p>
      </section>

      <dl className={styles.fields}>
        <div className={styles.field}>
          <dt>Transaction</dt>
          <dd>
            <CopyId value={transaction.id} />
          </dd>
        </div>
        <div className={styles.field}>
          <dt>Merchant</dt>
          <dd>
            <Link href={`/merchants/${transaction.merchantId}`} className={styles.merchant}>
              <Avatar name={merchantName} seed={transaction.merchantId} size={22} />
              {merchantName}
            </Link>
          </dd>
        </div>
        <div className={styles.field}>
          <dt>Card</dt>
          <dd className={styles.cardValue}>
            <Icon name="card" size={16} />
            {transaction.cardBrand} •••• {transaction.cardLast4}
          </dd>
        </div>
        <div className={styles.field}>
          <dt>Created</dt>
          <dd>{formatDate(transaction.createdAt)}</dd>
        </div>
        <div className={styles.field}>
          <dt>Currency</dt>
          <dd>{transaction.currency}</dd>
        </div>
      </dl>

      <section className={styles.section} aria-labelledby="txn-dispute-heading">
        <h3 id="txn-dispute-heading" className={styles.sectionTitle}>
          Dispute
        </h3>
        {dispute ? (
          <Link href="/disputes" className={styles.dispute}>
            <span className={styles.disputeText}>
              <span className={styles.disputeReason}>{dispute.reason}</span>
              <span className={styles.disputeMeta}>
                {dispute.id} · {dispute.resolvedAt ? `Resolved ${formatDate(dispute.resolvedAt)}` : `Opened ${formatDate(dispute.openedAt)}`}
              </span>
            </span>
            <StatusBadge status={dispute.status} />
          </Link>
        ) : (
          <p className={styles.none}>
            <Icon name="check" size={15} />
            No dispute raised on this transaction.
          </p>
        )}
      </section>
    </div>
  );
}
