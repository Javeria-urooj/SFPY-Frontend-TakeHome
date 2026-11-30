import { NextRequest, NextResponse } from "next/server";
import {
  getDisputesForMerchant,
  getMerchantById,
  getTransactionsForMerchant,
  updateMerchantPayoutSchedule
} from "@/lib/data";
import { PAYOUT_SCHEDULES, isPayoutSchedule } from "@/lib/domain";

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const merchant = getMerchantById(params.id);

  if (!merchant) {
    return NextResponse.json({ error: "Merchant not found" }, { status: 404 });
  }

  return NextResponse.json({
    merchant,
    transactions: getTransactionsForMerchant(params.id),
    disputes: getDisputesForMerchant(params.id)
  });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const payload = await request.json().catch(() => null);
  const payoutSchedule: unknown = payload?.payoutSchedule;

  if (!isPayoutSchedule(payoutSchedule)) {
    return NextResponse.json(
      { error: `payoutSchedule must be one of: ${PAYOUT_SCHEDULES.join(", ")}` },
      { status: 400 }
    );
  }

  const merchant = updateMerchantPayoutSchedule(params.id, payoutSchedule);

  if (!merchant) {
    return NextResponse.json({ error: "Merchant not found" }, { status: 404 });
  }

  return NextResponse.json({ merchant });
}
