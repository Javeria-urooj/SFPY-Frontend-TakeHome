/**
 * Browser-side API client for the Next.js route handlers in `app/api/*`.
 * All fetchers use relative URLs so they work in any environment.
 */
import type { Dispute, DisputeStatus, Merchant, PayoutSchedule, Transaction } from "./data";

interface TransactionsResponse {
  transactions: Transaction[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface MerchantDetailResponse {
  merchant: Merchant;
  transactions: Transaction[];
  disputes: Dispute[];
}

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers }
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(body.error ?? `Request failed (${response.status})`, response.status);
  }

  return response.json() as Promise<T>;
}

export async function fetchMerchants(): Promise<Merchant[]> {
  const data = await request<{ merchants: Merchant[] }>("/api/merchants");
  return data.merchants;
}

export function fetchMerchant(id: string): Promise<MerchantDetailResponse> {
  return request(`/api/merchants/${encodeURIComponent(id)}`);
}

export function patchMerchantPayout(id: string, payoutSchedule: PayoutSchedule) {
  return request<{ merchant: Merchant }>(`/api/merchants/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ payoutSchedule })
  });
}

export function fetchTransactions(params: URLSearchParams): Promise<TransactionsResponse> {
  return request(`/api/transactions?${params.toString()}`);
}

export async function fetchDisputes(): Promise<Dispute[]> {
  const data = await request<{ disputes: Dispute[] }>("/api/disputes");
  return data.disputes;
}

export function patchDispute(id: string, status: DisputeStatus) {
  return request<{ dispute: Dispute }>("/api/disputes", {
    method: "PATCH",
    body: JSON.stringify({ id, status })
  });
}
