"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { queryKeys, useDisputes, useMerchantMap } from "@/hooks/queries";
import { patchDispute } from "@/lib/api-client";
import type { Dispute } from "@/lib/data";
import { DISPUTE_STATUSES, applyDisputeStatus, isOpen, type DisputeStatus } from "@/lib/domain";
import { titleCase } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { EmptyState, ErrorState } from "@/components/ui/Feedback";
import { toast } from "@/store/useToastStore";
import { Icon } from "@/components/ui/Icon";
import { Panel } from "@/components/ui/Panel";
import ui from "@/components/ui/ui.module.css";
import { DisputeCard } from "./DisputeCard";
import { DisputeBoardSkeleton } from "./DisputesSkeleton";
import styles from "./Disputes.module.css";

type StatusFilter = DisputeStatus | "all";
const FILTERS: StatusFilter[] = ["all", ...DISPUTE_STATUSES];

export function DisputeBoard() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");
  const router = useRouter();

  const disputesQuery = useDisputes();
  const { map: merchants } = useMerchantMap();
  const disputes = useMemo(() => disputesQuery.data ?? [], [disputesQuery.data]);

  const counts = useMemo(() => {
    const result: Record<StatusFilter, number> = { all: disputes.length, new: 0, investigating: 0, won: 0, lost: 0 };
    disputes.forEach((dispute) => (result[dispute.status] += 1));
    return result;
  }, [disputes]);

  const visible = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return disputes.filter((dispute) => {
      if (statusFilter !== "all" && dispute.status !== statusFilter) return false;
      if (!needle) return true;
      return [dispute.id, dispute.reason, dispute.transactionId, merchants.get(dispute.merchantId)?.name ?? ""]
        .some((field) => field.toLowerCase().includes(needle));
    });
  }, [disputes, merchants, search, statusFilter]);

  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: DisputeStatus }) => patchDispute(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.disputes });
      const previous = queryClient.getQueryData<Dispute[]>(queryKeys.disputes);

      queryClient.setQueryData<Dispute[]>(queryKeys.disputes, (current) =>
        current?.map((dispute) => (dispute.id === id ? applyDisputeStatus(dispute, status) : dispute))
      );

      return { previous };
    },
    onError: (err: Error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(queryKeys.disputes, context.previous);
      toast.error("Couldn’t update dispute", `The change was rolled back. ${err.message}`);
    },
    onSuccess: ({ dispute }) => {
      toast.success(`${dispute.id} moved to ${titleCase(dispute.status)}`, dispute.reason);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.disputes });
      queryClient.invalidateQueries({ queryKey: queryKeys.merchantDetails });
      // Server-rendered dashboard metrics read the same store; drop the cached RSC payload.
      router.refresh();
    }
  });

  const open = disputes.filter((dispute) => isOpen(dispute.status)).length;
  const decided = disputes.length - open;
  const winRate = decided ? Math.round((counts.won / decided) * 100) : 0;

  if (disputesQuery.isLoading) return <DisputeBoardSkeleton />;

  if (disputesQuery.isError) {
    return (
      <ErrorState
        title="Could not load disputes"
        description="The disputes service did not respond."
        onRetry={() => disputesQuery.refetch()}
        retrying={disputesQuery.isFetching}
      />
    );
  }

  return (
    <>
      <section className={ui.metrics} aria-label="Dispute summary">
        <Card title="Open cases" value={open} helperText="New or investigating" icon="shield" tone="violet" />
        <Card title="Investigating" value={counts.investigating} helperText="Evidence in review" icon="search" tone="amber" />
        <Card title="Won" value={counts.won} helperText={`${counts.lost} lost`} icon="check" tone="teal" />
        <Card title="Win rate" value={`${winRate}%`} helperText={`Across ${decided} resolved cases`} icon="trendUp" tone="rose" />
      </section>

      <Panel
        id="disputes"
        title="Case board"
        description="Change status inline — updates apply instantly and roll back on failure."
        icon="shield"
      >
        <div className={styles.toolbar}>
          <div className={ui.tabs} role="group" aria-label="Filter by status">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className={ui.tab}
                aria-pressed={statusFilter === filter}
                onClick={() => setStatusFilter(filter)}
              >
                {filter === "all" ? "All" : titleCase(filter)}
                <span className={ui.tabCount}>{counts[filter]}</span>
              </button>
            ))}
          </div>

          <div className={`${ui.inputWithIcon} ${styles.search}`}>
            <label htmlFor="dispute-search" className="sr-only">
              Search disputes
            </label>
            <Icon name="search" size={16} className={ui.inputIcon} />
            <input
              id="dispute-search"
              type="search"
              className={ui.control}
              placeholder="Reason, merchant, or ID"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <EmptyState title="No disputes match" description="Try another status or search term." />
        ) : (
          <div className={styles.grid}>
            {visible.map((dispute) => (
              <DisputeCard
                key={dispute.id}
                dispute={dispute}
                merchant={merchants.get(dispute.merchantId)}
                pending={mutation.isPending && mutation.variables?.id === dispute.id}
                onStatusChange={(status) => mutation.mutate({ id: dispute.id, status })}
              />
            ))}
          </div>
        )}
      </Panel>
    </>
  );
}
