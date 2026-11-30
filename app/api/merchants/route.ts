import { NextResponse } from "next/server";
import { getMerchants } from "@/lib/data";

// Reads the mutable in-memory store; must not be prerendered at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ merchants: getMerchants() });
}
