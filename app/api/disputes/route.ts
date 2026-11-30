import { NextRequest, NextResponse } from "next/server";
import { getDisputes, updateDisputeStatus } from "@/lib/data";
import { DISPUTE_STATUSES, isDisputeStatus } from "@/lib/domain";

export async function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get("status");
  let disputes = getDisputes();

  if (status && status !== "all") {
    disputes = disputes.filter((dispute) => dispute.status === status);
  }

  disputes = [...disputes].sort((a, b) => +new Date(b.openedAt) - +new Date(a.openedAt));

  return NextResponse.json({ disputes });
}

export async function PATCH(request: NextRequest) {
  const payload = await request.json().catch(() => null);
  const id = payload?.id as string | undefined;
  const status: unknown = payload?.status;

  if (!id || !isDisputeStatus(status)) {
    return NextResponse.json(
      { error: `Body must include id and a valid status (${DISPUTE_STATUSES.join(", ")})` },
      { status: 400 }
    );
  }

  const dispute = updateDisputeStatus(id, status);

  if (!dispute) {
    return NextResponse.json({ error: "Dispute not found" }, { status: 404 });
  }

  return NextResponse.json({ dispute });
}
