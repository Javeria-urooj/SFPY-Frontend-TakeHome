"use client";

import clsx from "clsx";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { queryKeys } from "@/hooks/queries";
import { patchMerchantPayout, type MerchantDetailResponse } from "@/lib/api-client";
import type { Merchant } from "@/lib/data";
import { PAYOUT_SCHEDULES, type PayoutSchedule } from "@/lib/domain";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import ui from "@/components/ui/ui.module.css";
import { toast } from "@/store/useToastStore";
import { PAYOUT_SCHEDULE_COPY } from "./payoutSchedules";
import styles from "./Merchant.module.css";

interface PayoutScheduleFormProps {
  merchant: Merchant;
}

export function PayoutScheduleForm({ merchant }: PayoutScheduleFormProps) {
  const queryClient = useQueryClient();
  const current = merchant.payoutSchedule as PayoutSchedule;
  const [schedule, setSchedule] = useState<PayoutSchedule>(current);
  const router = useRouter();
  const merchantKey = queryKeys.merchant(merchant.id);

  const mutation = useMutation({
    mutationFn: (next: PayoutSchedule) => patchMerchantPayout(merchant.id, next),
    // Optimistic: write the new schedule into the cache before the server responds.
    onMutate: async (next) => {
      await queryClient.cancelQueries({ queryKey: merchantKey });
      const previous = queryClient.getQueryData<MerchantDetailResponse>(merchantKey);

      queryClient.setQueryData<MerchantDetailResponse>(merchantKey, (data) =>
        data ? { ...data, merchant: { ...data.merchant, payoutSchedule: next } } : data
      );

      return { previous };
    },
    onError: (err: Error, _next, context) => {
      if (context?.previous) queryClient.setQueryData(merchantKey, context.previous);
      const rolledBack = context?.previous?.merchant.payoutSchedule ?? current;
      setSchedule(rolledBack as PayoutSchedule);
      toast.error("Couldn’t update payout schedule", `The change was rolled back. ${err.message}`);
    },
    onSuccess: ({ merchant: updated }) => {
      const label = PAYOUT_SCHEDULE_COPY[updated.payoutSchedule as PayoutSchedule]?.label;
      toast.success(`Payouts set to ${label ?? updated.payoutSchedule}`, updated.name);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: merchantKey });
      queryClient.invalidateQueries({ queryKey: queryKeys.merchants });
      router.refresh();
    }
  });

  const unchanged = schedule === current;

  return (
    <form
      className={ui.stackTight}
      onSubmit={(event) => {
        event.preventDefault();
        if (!unchanged) mutation.mutate(schedule);
      }}
    >
      <fieldset className={styles.fieldset} disabled={mutation.isPending}>
        <legend className="sr-only">Payout schedule</legend>
        {PAYOUT_SCHEDULES.map((value) => (
          <label key={value} className={styles.option}>
            <input
              type="radio"
              name="payout-schedule"
              value={value}
              checked={schedule === value}
              onChange={() => setSchedule(value)}
              className={styles.radio}
            />
            <span className={styles.radioDot} aria-hidden="true" />
            <span className={styles.optionText}>
              <span className={styles.optionTitle}>{PAYOUT_SCHEDULE_COPY[value].label}</span>
              <span className={styles.optionHint}>{PAYOUT_SCHEDULE_COPY[value].hint}</span>
            </span>
            {value === current ? <span className={styles.currentTag}>Current</span> : null}
          </label>
        ))}
      </fieldset>

      <button
        type="submit"
        className={clsx(ui.button, styles.fullWidth)}
        disabled={mutation.isPending || unchanged}
      >
        {mutation.isPending ? <Spinner size={15} /> : <Icon name="calendar" size={16} />}
        {mutation.isPending ? "Saving…" : "Update schedule"}
      </button>
    </form>
  );
}
