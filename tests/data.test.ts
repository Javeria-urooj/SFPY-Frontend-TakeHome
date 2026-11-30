import {
  getDashboardMetrics,
  getMerchantById,
  queryTransactions,
  resetStores,
  updateDisputeStatus,
  updateMerchantPayoutSchedule
} from "@/lib/data";

describe("lib/data mutations and queries", () => {
  beforeEach(() => {
    resetStores();
  });

  it("aggregates dashboard metrics from seed merchants", () => {
    const metrics = getDashboardMetrics();
    expect(metrics.merchantCount).toBe(4);
    expect(metrics.activeMerchants).toBe(2);
    expect(metrics.totalVolume).toBe(128400 + 85400 + 45200 + 0);
    expect(metrics.pendingPayout).toBe(6400 + 9200 + 0 + 0);
    expect(metrics.openDisputes).toBe(2);
  });

  it("filters and paginates transactions", () => {
    const page1 = queryTransactions({ status: "succeeded", page: 1, pageSize: 1 });
    expect(page1.transactions).toHaveLength(1);
    expect(page1.total).toBe(2);
    expect(page1.totalPages).toBe(2);
    expect(page1.transactions[0].status).toBe("succeeded");
  });

  it("updates payout schedule in memory", () => {
    const updated = updateMerchantPayoutSchedule("mrc_001", "daily");
    expect(updated?.payoutSchedule).toBe("daily");
    expect(getMerchantById("mrc_001")?.payoutSchedule).toBe("daily");
  });

  it("sets resolvedAt when a dispute is won or lost", () => {
    const won = updateDisputeStatus("dsp_601", "won");
    expect(won?.status).toBe("won");
    expect(won?.resolvedAt).toBeTruthy();

    const reopened = updateDisputeStatus("dsp_601", "investigating");
    expect(reopened?.status).toBe("investigating");
    expect(reopened?.resolvedAt).toBeUndefined();
  });
});
