import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  return NextResponse.json({ merchant: { id: params.id } });
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const payload = await request.json();
  return NextResponse.json({ message: "Persist payout schedule update here", payload, id: params.id });
}
