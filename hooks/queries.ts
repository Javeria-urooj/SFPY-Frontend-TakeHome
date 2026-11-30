"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchDisputes,
  fetchMerchant,
  fetchMerchants,
  fetchTransactions
} from "@/lib/api-client";
import type { Merchant } from "@/lib/data";

/** Centralised query keys so optimistic updates and invalidation stay in sync. */
export const queryKeys = {
  merchants: ["merchants"] as const,
  merchantDetails: ["merchant"] as const,
  merchant: (id: string) => ["merchant", id] as const,
  transactions: (params: string) => ["transactions", params] as const,
  disputes: ["disputes"] as const
};

function useMerchants() {
  return useQuery({ queryKey: queryKeys.merchants, queryFn: fetchMerchants });
}

export function useMerchantMap() {
  const query = useMerchants();
  const map = useMemo(() => {
    const entries = (query.data ?? []).map((merchant) => [merchant.id, merchant] as const);
    return new Map<string, Merchant>(entries);
  }, [query.data]);
  return { ...query, map };
}

export function useMerchant(id: string) {
  return useQuery({ queryKey: queryKeys.merchant(id), queryFn: () => fetchMerchant(id) });
}

export function useTransactions(params: URLSearchParams) {
  const key = params.toString();
  return useQuery({
    queryKey: queryKeys.transactions(key),
    queryFn: () => fetchTransactions(params),
    placeholderData: (previous) => previous
  });
}

export function useDisputes() {
  return useQuery({ queryKey: queryKeys.disputes, queryFn: fetchDisputes });
}
