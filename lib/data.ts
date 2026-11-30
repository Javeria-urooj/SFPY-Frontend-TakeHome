import merchantsSeed from "../mock-api/merchants.json";
import transactionsSeed from "../mock-api/transactions.json";
import disputesSeed from "../mock-api/disputes.json";
import { applyDisputeStatus, isOpen, type DisputeStatus, type PayoutSchedule } from "./domain";

export type { DisputeStatus, PayoutSchedule };

export type Merchant = (typeof merchantsSeed)[number] & {
  notes?: string;
};

export type Transaction = (typeof transactionsSeed)[number];

export type Dispute = (typeof disputesSeed)[number] & {
  status: DisputeStatus;
  resolvedAt?: string;
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

let merchantsStore: Merchant[] = clone(merchantsSeed) as Merchant[];
let transactionsStore: Transaction[] = clone(transactionsSeed) as Transaction[];
let disputesStore: Dispute[] = clone(disputesSeed) as Dispute[];

export function getMerchants() {
  return merchantsStore;
}

export function getMerchantById(id: string) {
  return merchantsStore.find((merchant) => merchant.id === id) ?? null;
}

export function getTransactions() {
  return transactionsStore;
}

export function getDisputes() {
  return disputesStore;
}

export function getTransactionsForMerchant(merchantId: string) {
  return transactionsStore.filter((txn) => txn.merchantId === merchantId);
}

export function getDisputesForMerchant(merchantId: string) {
  return disputesStore.filter((dispute) => dispute.merchantId === merchantId);
}

export function getDashboardMetrics() {
  const merchants = getMerchants();
  const totalVolume = merchants.reduce((sum, merchant) => sum + merchant.totalVolume, 0);
  const pendingPayout = merchants.reduce((sum, merchant) => sum + merchant.pendingPayout, 0);
  const activeMerchants = merchants.filter((merchant) => merchant.status === "active").length;
  const openDisputes = getDisputes().filter((dispute) => isOpen(dispute.status)).length;

  return {
    totalVolume,
    pendingPayout,
    activeMerchants,
    merchantCount: merchants.length,
    openDisputes
  };
}

interface TransactionQuery {
  status?: string;
  merchantId?: string;
  q?: string;
  page?: number;
  pageSize?: number;
}

function clampInt(value: number | undefined, fallback: number, min: number, max: number) {
  const n = Number.isFinite(value) ? Math.trunc(value as number) : fallback;
  return Math.min(max, Math.max(min, n));
}

export function queryTransactions(query: TransactionQuery = {}) {
  const pageSize = clampInt(query.pageSize, 5, 1, 50);
  const needle = query.q?.trim().toLowerCase();

  let filtered = [...transactionsStore];

  if (query.status && query.status !== "all") {
    filtered = filtered.filter((txn) => txn.status === query.status);
  }

  if (query.merchantId && query.merchantId !== "all") {
    filtered = filtered.filter((txn) => txn.merchantId === query.merchantId);
  }

  if (needle) {
    filtered = filtered.filter((txn) => {
      const merchant = getMerchantById(txn.merchantId);
      return (
        txn.id.toLowerCase().includes(needle) ||
        txn.status.toLowerCase().includes(needle) ||
        txn.cardBrand.toLowerCase().includes(needle) ||
        txn.cardLast4.includes(needle) ||
        merchant?.name.toLowerCase().includes(needle)
      );
    });
  }

  filtered.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = clampInt(query.page, 1, 1, totalPages);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  return {
    transactions: data,
    page,
    pageSize,
    total,
    totalPages
  };
}

export function updateMerchantPayoutSchedule(id: string, payoutSchedule: PayoutSchedule) {
  const index = merchantsStore.findIndex((merchant) => merchant.id === id);
  if (index === -1) {
    return null;
  }

  merchantsStore[index] = {
    ...merchantsStore[index],
    payoutSchedule
  };

  return merchantsStore[index];
}

export function updateDisputeStatus(id: string, status: DisputeStatus) {
  const index = disputesStore.findIndex((dispute) => dispute.id === id);
  if (index === -1) {
    return null;
  }

  disputesStore[index] = applyDisputeStatus(disputesStore[index], status);
  return disputesStore[index];
}

/** Test helper — restores seed data between unit tests. */
export function resetStores() {
  merchantsStore = clone(merchantsSeed) as Merchant[];
  transactionsStore = clone(transactionsSeed) as Transaction[];
  disputesStore = clone(disputesSeed) as Dispute[];
}
