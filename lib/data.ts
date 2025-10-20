import merchants from "@/mock-api/merchants.json";
import transactions from "@/mock-api/transactions.json";
import disputes from "@/mock-api/disputes.json";

type Merchant = (typeof merchants)[number];
type Transaction = (typeof transactions)[number];
type Dispute = (typeof disputes)[number];

export type { Merchant, Transaction, Dispute };

export function getMerchants() {
  return merchants as Merchant[];
}

export function getTransactions() {
  return transactions as Transaction[];
}

export function getDisputes() {
  return disputes as Dispute[];
}
