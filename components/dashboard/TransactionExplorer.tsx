"use client";

import clsx from "clsx";
import Link from "next/link";
import { useMemo, useState } from "react";
import { downloadCsv, toCsv } from "@/lib/csv";
import type { Transaction } from "@/lib/data";
import { formatCurrency, formatDate, titleCase } from "@/lib/format";
import { useMerchantMap, useTransactions } from "@/hooks/queries";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { Avatar } from "@/components/ui/Avatar";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { ErrorState } from "@/components/ui/Feedback";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import { Select, type SelectOption } from "@/components/ui/Select";
import { LoadingRegion, TableSkeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";
import { TransactionDrawer } from "@/components/transactions/TransactionDrawer";
import { StatusBadge } from "@/components/ui/StatusBadge";
import ui from "@/components/ui/ui.module.css";
import styles from "./Dashboard.module.css";

const PAGE_SIZE = 5;
const STATUS_OPTIONS: SelectOption<string>[] = [
  { value: "all", label: "All statuses" },
  ...["succeeded", "pending", "failed", "refunded", "manual_review"].map((value) => ({
    value,
    label: titleCase(value)
  }))
];

const CSV_HEADER = ["id", "merchant", "amount", "currency", "status", "createdAt", "cardBrand", "cardLast4"];

export function TransactionExplorer() {
  const [status, setStatus] = useState("all");
  const [merchantId, setMerchantId] = useState("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Transaction | null>(null);

  const { data: merchantList = [], map: merchants } = useMerchantMap();
  const debouncedQ = useDebouncedValue(q.trim());

  const params = useMemo(
    () =>
      new URLSearchParams({
        page: String(page),
        pageSize: String(PAGE_SIZE),
        status,
        merchantId,
        q: debouncedQ
      }),
    [page, status, merchantId, debouncedQ]
  );

  const transactionsQuery = useTransactions(params);
  const result = transactionsQuery.data;
  const rows = result?.transactions ?? [];
  const currentPage = result?.page ?? 1;
  const totalPages = result?.totalPages ?? 1;
  const total = result?.total ?? 0;
  const firstRow = total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const lastRow = Math.min(total, currentPage * PAGE_SIZE);

  function exportCsv() {
    const csvRows = rows.map((row) => [
      row.id,
      merchants.get(row.merchantId)?.name ?? row.merchantId,
      row.amount,
      row.currency,
      row.status,
      row.createdAt,
      row.cardBrand,
      row.cardLast4
    ]);
    downloadCsv(`transactions-page-${currentPage}.csv`, toCsv(CSV_HEADER, csvRows));
  }

  const merchantOptions = useMemo<SelectOption<string>[]>(
    () => [
      { value: "all", label: "All merchants" },
      ...merchantList.map((merchant) => ({ value: merchant.id, label: merchant.name }))
    ],
    [merchantList]
  );

  const columns: Column<Transaction>[] = [
    { key: "id", header: "Transaction", render: (row) => <code>{row.id}</code> },
    {
      key: "merchantId",
      header: "Merchant",
      render: (row) => {
        const name = merchants.get(row.merchantId)?.name ?? row.merchantId;
        return (
          <Link className={clsx(ui.inlineLink, styles.merchantCell)} href={`/merchants/${row.merchantId}`}>
            <Avatar name={name} seed={row.merchantId} size={22} />
            {name}
          </Link>
        );
      }
    },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "cardBrand",
      header: "Card",
      hideOnMobile: true,
      render: (row) => (
        <span className={styles.cardCell}>
          <span className={styles.cardBrand}>{row.cardBrand}</span>
          •••• {row.cardLast4}
        </span>
      )
    },
    { key: "createdAt", header: "Created", render: (row) => formatDate(row.createdAt) },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      render: (row) => <span className={styles.amount}>{formatCurrency(row.amount, row.currency)}</span>
    }
  ];

  return (
    <Panel
      id="transactions"
      title="Transactions"
      description="Filter, paginate, and export the current page of results."
      icon="receipt"
      actions={
        <button
          type="button"
          className={clsx(ui.button, ui.buttonSecondary)}
          onClick={exportCsv}
          disabled={!rows.length}
        >
          <Icon name="download" size={16} />
          Export CSV
        </button>
      }
    >
      <div className={ui.filters}>
        <div className={ui.field}>
          <label htmlFor="txn-search" className={ui.label}>
            Search
          </label>
          <div className={ui.inputWithIcon}>
            <Icon name="search" size={16} className={ui.inputIcon} />
            <input
              id="txn-search"
              type="search"
              className={ui.control}
              placeholder="ID, card brand, last 4, merchant…"
              value={q}
              onChange={(event) => {
                setQ(event.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>

        <Select
          label="Status"
          value={status}
          options={STATUS_OPTIONS}
          onChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        />

        <Select
          label="Merchant"
          value={merchantId}
          options={merchantOptions}
          onChange={(value) => {
            setMerchantId(value);
            setPage(1);
          }}
        />
      </div>

      {transactionsQuery.isLoading ? (
        <LoadingRegion label="Loading transactions">
          <TableSkeleton rows={PAGE_SIZE} columns={columns.length} />
        </LoadingRegion>
      ) : transactionsQuery.isError ? (
        <ErrorState
          title="Could not load transactions"
          description="Check your connection and try again."
          onRetry={() => transactionsQuery.refetch()}
          retrying={transactionsQuery.isFetching}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            rows={rows}
            caption="Filtered merchant transactions"
            emptyMessage="No transactions match the current filters."
            busy={transactionsQuery.isFetching}
            onRowClick={setSelected}
            rowLabel={(row) => `View transaction ${row.id}`}
            activeRowId={selected?.id}
          />

          <div className={ui.pagination}>
            <p className={`${ui.muted} ${styles.pageInfo}`} aria-live="polite">
              {transactionsQuery.isFetching ? <Spinner size={14} label="Updating results" /> : null}
              Showing <strong>{firstRow}–{lastRow}</strong> of <strong>{total}</strong> · page{" "}
              {currentPage} of {totalPages}
            </p>
            <div className={ui.buttonRow}>
              <button
                type="button"
                className={clsx(ui.button, ui.buttonGhost)}
                disabled={currentPage <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                <Icon name="chevronLeft" size={16} />
                Previous
              </button>
              <button
                type="button"
                className={clsx(ui.button, ui.buttonGhost)}
                disabled={currentPage >= totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
                <Icon name="chevronRight" size={16} />
              </button>
            </div>
          </div>
        </>
      )}
      <TransactionDrawer transaction={selected} onClose={() => setSelected(null)} />
    </Panel>
  );
}
