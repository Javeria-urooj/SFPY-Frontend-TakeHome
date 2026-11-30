/**
 * Domain constants and pure business rules.
 * Shared by the server (route handlers, in-memory store) and the client (optimistic updates),
 * so it must not import the JSON seeds or anything browser/server specific.
 */

export const DISPUTE_STATUSES = ["new", "investigating", "won", "lost"] as const;
export type DisputeStatus = (typeof DISPUTE_STATUSES)[number];

export const PAYOUT_SCHEDULES = ["daily", "weekly", "monthly", "manual"] as const;
export type PayoutSchedule = (typeof PAYOUT_SCHEDULES)[number];

export function isDisputeStatus(value: unknown): value is DisputeStatus {
  return DISPUTE_STATUSES.includes(value as DisputeStatus);
}

export function isPayoutSchedule(value: unknown): value is PayoutSchedule {
  return PAYOUT_SCHEDULES.includes(value as PayoutSchedule);
}

function isResolved(status: DisputeStatus) {
  return status === "won" || status === "lost";
}

export function isOpen(status: DisputeStatus) {
  return !isResolved(status);
}

/**
 * Applies a status change: won/lost stamps `resolvedAt` (keeping an existing stamp),
 * reopening clears it.
 */
export function applyDisputeStatus<T extends { status: DisputeStatus; resolvedAt?: string }>(
  dispute: T,
  status: DisputeStatus,
  now: () => string = () => new Date().toISOString()
): T {
  return {
    ...dispute,
    status,
    resolvedAt: isResolved(status) ? dispute.resolvedAt ?? now() : undefined
  };
}

export function needsAttention(merchant: { status: string }) {
  return merchant.status === "watch" || merchant.status === "suspended";
}
