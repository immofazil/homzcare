import { handleLeadSubmission } from "@/app/api/leads/route";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleLeadSubmission(req);
}

export async function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}
