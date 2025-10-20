import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ disputes: [] });
}

export async function PATCH(request: NextRequest) {
  const payload = await request.json();
  return NextResponse.json({ message: "Handle dispute status mutation here", payload });
}
"Handle dispute status mutation here", payload });
}
