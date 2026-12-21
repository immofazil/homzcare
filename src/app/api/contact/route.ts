import { NextResponse } from "next/server";
import { handleLeadSubmission } from "@/lib/leads-handler";

export const runtime = "nodejs";

export async function POST(req: Request) {
  return handleLeadSubmission(req);
}

export async function GET() {
  return NextResponse.json({ ok: true, route: "contact", method: "POST" });
}
