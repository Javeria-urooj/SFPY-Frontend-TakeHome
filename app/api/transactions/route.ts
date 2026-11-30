import { NextRequest, NextResponse } from "next/server";
import { queryTransactions } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const result = queryTransactions({
    status: searchParams.get("status") ?? undefined,
    merchantId: searchParams.get("merchantId") ?? undefined,
    q: searchParams.get("q") ?? undefined,
    page: Number(searchParams.get("page") ?? "1"),
    pageSize: Number(searchParams.get("pageSize") ?? "5")
  });

  return NextResponse.json(result);
}
