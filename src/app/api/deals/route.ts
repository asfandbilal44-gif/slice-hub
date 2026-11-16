import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const deals = await db.deal.findMany({
      orderBy: [{ sortOrder: "asc" }],
      include: { items: true },
    });
    return NextResponse.json({ deals });
  } catch (e) {
    console.error("GET /api/deals error", e);
    return NextResponse.json(
      { deals: [], error: "Failed to load deals" },
      { status: 200 }
    );
  }
}
