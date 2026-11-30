import { toCsv } from "@/lib/csv";
import { applyDisputeStatus, isDisputeStatus, isPayoutSchedule, needsAttention } from "@/lib/domain";

const dispute = { status: "new" as const, resolvedAt: undefined as string | undefined };
const now = () => "2024-03-10T00:00:00.000Z";

describe("applyDisputeStatus", () => {
  it("stamps resolvedAt when a dispute is won or lost", () => {
    expect(applyDisputeStatus(dispute, "won", now).resolvedAt).toBe(now());
    expect(applyDisputeStatus(dispute, "lost", now).resolvedAt).toBe(now());
  });

  it("keeps the original stamp when moving between resolved states", () => {
    const won = { status: "won" as const, resolvedAt: "2024-03-08T08:30:00.000Z" };
    expect(applyDisputeStatus(won, "lost", now).resolvedAt).toBe("2024-03-08T08:30:00.000Z");
  });

  it("clears resolvedAt when reopened", () => {
    const won = applyDisputeStatus(dispute, "won", now);
    expect(applyDisputeStatus(won, "investigating", now).resolvedAt).toBeUndefined();
  });
});

describe("guards", () => {
  it("validates dispute statuses and payout schedules", () => {
    expect(isDisputeStatus("won")).toBe(true);
    expect(isDisputeStatus("closed")).toBe(false);
    expect(isPayoutSchedule("weekly")).toBe(true);
    expect(isPayoutSchedule(undefined)).toBe(false);
  });

  it("flags watch and suspended merchants for attention", () => {
    expect(needsAttention({ status: "watch" })).toBe(true);
    expect(needsAttention({ status: "suspended" })).toBe(true);
    expect(needsAttention({ status: "active" })).toBe(false);
  });
});

describe("toCsv", () => {
  it("quotes every cell and escapes embedded quotes", () => {
    expect(toCsv(["id", "name"], [[1, 'Say "hi"']])).toBe('"id","name"\n"1","Say ""hi"""');
  });
});
