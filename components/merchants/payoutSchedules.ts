import type { PayoutSchedule } from "@/lib/domain";

export const PAYOUT_SCHEDULE_COPY: Record<PayoutSchedule, { label: string; hint: string }> = {
  daily: { label: "Daily", hint: "Settled every business day" },
  weekly: { label: "Weekly", hint: "Settled every Monday" },
  monthly: { label: "Monthly", hint: "Settled on the 1st of each month" },
  manual: { label: "Manual", hint: "Held until released by an operator" }
};
