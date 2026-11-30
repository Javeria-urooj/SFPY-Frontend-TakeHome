/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { GET as getDisputes, PATCH as patchDispute } from "@/app/api/disputes/route";
import { GET as getMerchant, PATCH as patchMerchant } from "@/app/api/merchants/[id]/route";
import { GET as getTransactions } from "@/app/api/transactions/route";
import { resetStores } from "@/lib/data";

const url = (path: string) => `http://localhost${path}`;
const json = (path: string, method: string, body: unknown) =>
  new NextRequest(url(path), { method, body: JSON.stringify(body), headers: { "Content-Type": "application/json" } });

beforeEach(() => resetStores());

describe("GET /api/transactions", () => {
  it("filters by status and paginates", async () => {
    const res = await getTransactions(new NextRequest(url("/api/transactions?status=succeeded&pageSize=1&page=2")));
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.page).toBe(2);
    expect(body.transactions).toHaveLength(1);
    expect(body.transactions.every((t: { status: string }) => t.status === "succeeded")).toBe(true);
  });

  it("falls back to sane values for junk or out-of-range paging", async () => {
    const junk = await (await getTransactions(new NextRequest(url("/api/transactions?page=abc&pageSize=xyz")))).json();
    expect(junk.page).toBe(1);
    expect(junk.pageSize).toBe(5);
    expect(junk.transactions.length).toBeGreaterThan(0);

    const past = await (await getTransactions(new NextRequest(url("/api/transactions?page=999")))).json();
    expect(past.page).toBe(past.totalPages);
    expect(past.transactions.length).toBeGreaterThan(0);
  });
});

describe("/api/merchants/[id]", () => {
  it("returns a merchant with its transactions and disputes", async () => {
    const res = await getMerchant(new NextRequest(url("/api/merchants/mrc_002")), { params: { id: "mrc_002" } });
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.merchant.name).toBe("ByteWorks");
    expect(body.disputes.length).toBeGreaterThan(0);
  });

  it("404s for an unknown merchant", async () => {
    const res = await getMerchant(new NextRequest(url("/api/merchants/nope")), { params: { id: "nope" } });
    expect(res.status).toBe(404);
  });

  it("PATCH updates the payout schedule and persists it", async () => {
    const res = await patchMerchant(json("/api/merchants/mrc_001", "PATCH", { payoutSchedule: "daily" }), {
      params: { id: "mrc_001" }
    });
    expect(res.status).toBe(200);
    const after = await (await getMerchant(new NextRequest(url("/api/merchants/mrc_001")), { params: { id: "mrc_001" } })).json();
    expect(after.merchant.payoutSchedule).toBe("daily");
  });

  it("PATCH rejects an invalid schedule and malformed JSON with 400", async () => {
    const bad = await patchMerchant(json("/api/merchants/mrc_001", "PATCH", { payoutSchedule: "hourly" }), {
      params: { id: "mrc_001" }
    });
    expect(bad.status).toBe(400);

    const malformed = new NextRequest(url("/api/merchants/mrc_001"), { method: "PATCH", body: "{not json" });
    expect((await patchMerchant(malformed, { params: { id: "mrc_001" } })).status).toBe(400);
  });
});

describe("/api/disputes", () => {
  it("PATCH to won stamps resolvedAt; reopening clears it", async () => {
    const won = await (await patchDispute(json("/api/disputes", "PATCH", { id: "dsp_601", status: "won" }))).json();
    expect(won.dispute.resolvedAt).toBeTruthy();

    const reopened = await (
      await patchDispute(json("/api/disputes", "PATCH", { id: "dsp_601", status: "investigating" }))
    ).json();
    expect(reopened.dispute.resolvedAt).toBeUndefined();
  });

  it("PATCH validates status and dispute id", async () => {
    expect((await patchDispute(json("/api/disputes", "PATCH", { id: "dsp_601", status: "closed" }))).status).toBe(400);
    expect((await patchDispute(json("/api/disputes", "PATCH", { id: "dsp_999", status: "won" }))).status).toBe(404);
  });

  it("GET filters by status", async () => {
    const body = await (await getDisputes(new NextRequest(url("/api/disputes?status=lost")))).json();
    expect(body.disputes.map((d: { status: string }) => d.status)).toEqual(["lost"]);
  });
});
