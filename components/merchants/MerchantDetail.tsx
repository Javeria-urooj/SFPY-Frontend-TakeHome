"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useMerchant } from "@/hooks/queries";
import { ApiError } from "@/lib/api-client";
import type { Transaction } from "@/lib/data";
import { formatCurrency, formatDate, formatPercent } from "@/lib/format";
import { useAppStore } from "@/store/useAppStore";
import { Card } from "@/components/ui/Card";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Alert, EmptyState, ErrorState } from "@/components/ui/Feedback";
import { Panel } from "@/components/ui/Panel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import ui from "@/components/ui/ui.module.css";
import { TransactionDrawer } from "@/components/transactions/TransactionDrawer";
import { MerchantDetailSkeleton } from "./MerchantDetailSkeleton";
import { MerchantProfileHeader } from "./MerchantProfileHeader";
import { PayoutScheduleForm } from "./PayoutScheduleForm";
import { RelatedDisputes } from "./RelatedDisputes";
import { RiskIndicators } from "./RiskIndicators";

const TXN_COLUMNS: Column<Transaction>[] = [
  { key: "id", header: "ID", render: (row) => <code>{row.id}</code> },
  { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
  { key: "card", header: "Card", hideOnMobile: true, render: (row) => `${row.cardBrand} •••• ${row.cardLast4}` },
  { key: "createdAt", header: "Created", render: (row) => formatDate(row.createdAt) },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    render: (row) => <strong>{formatCurrency(row.amount, row.currency)}</strong>
  }
];

export function MerchantDetail({ merchantId }: { merchantId: string }) {
  const setLastViewedMerchantId = useAppStore((state) => state.setLastViewedMerchantId);
  const { data, isLoading, isError, error, refetch, isFetching } = useMerchant(merchantId);
  const [selected, setSelected] = useState<Transaction | null>(null);

  useEffect(() => {
    if (data?.merchant.id) setLastViewedMerchantId(data.merchant.id);
  }, [data?.merchant.id, setLastViewedMerchantId]);

  const transactions = useMemo(
    () =>
      [...(data?.transactions ?? [])].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [data?.transactions]
  );

  if (isLoading) {
    return <MerchantDetailSkeleton />;
  }

  if (isError || !data) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <div className={ui.stackTight}>
        {notFound ? (
          <EmptyState icon="store" title="Merchant not found" description={`No merchant with ID “${merchantId}”.`} />
        ) : (
          <ErrorState
            title="Could not load this merchant"
            description="The merchant service did not respond."
            onRetry={() => refetch()}
            retrying={isFetching}
          />
        )}
        <Link className={ui.inlineLink} href="/">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  const { merchant, disputes } = data;
  const openDisputes = disputes.filter((dispute) => !dispute.resolvedAt).length;

  return (
    <>
      <MerchantProfileHeader merchant={merchant} />

      {merchant.notes ? (
        <Alert tone={merchant.riskRating === "high" ? "danger" : "info"}>{merchant.notes}</Alert>
      ) : null}
      {merchant.riskRating === "high" ? (
        <Alert tone="danger">
          <strong>High risk rating.</strong> Review recent disputes and failed transactions before
          adjusting payouts.
        </Alert>
      ) : null}

      <section className={ui.metrics} aria-label="Merchant KPIs">
        <Card title="Total volume" value={formatCurrency(merchant.totalVolume)} icon="trendUp" tone="violet" />
        <Card title="Pending payout" value={formatCurrency(merchant.pendingPayout)} icon="wallet" tone="teal" />
        <Card
          title="Monthly growth"
          value={formatPercent(merchant.monthlyGrowth)}
          helperText="Month over month volume"
          icon={merchant.monthlyGrowth < 0 ? "trendDown" : "trendUp"}
          tone="amber"
        />
        <Card
          title="Open disputes"
          value={openDisputes}
          helperText={`${disputes.length} total on file`}
          icon="shield"
          tone="rose"
        />
      </section>

      <div className={ui.split}>
        <div className={ui.stack}>
          <Panel
            title="Recent payouts & transactions"
            description="Latest activity for this merchant, newest first."
            icon="receipt"
          >
            <DataTable
              columns={TXN_COLUMNS}
              rows={transactions}
              caption={`Transactions for ${merchant.name}`}
              emptyMessage="No transactions yet for this merchant."
              onRowClick={setSelected}
              rowLabel={(row) => `View transaction ${row.id}`}
              activeRowId={selected?.id}
            />
          </Panel>
          <RelatedDisputes disputes={disputes} />
        </div>

        <div className={ui.stack}>
          <Panel
            title="Payout schedule"
            description="Saves optimistically; rolls back if the update fails."
            icon="calendar"
          >
            <PayoutScheduleForm merchant={merchant} />
          </Panel>
          <RiskIndicators merchant={merchant} transactions={data.transactions} disputes={disputes} />
        </div>
      </div>

      <TransactionDrawer transaction={selected} onClose={() => setSelected(null)} />
    </>
  );
}
