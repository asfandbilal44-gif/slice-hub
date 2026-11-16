import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await db.category.findMany({
      orderBy: [{ sortOrder: "asc" }],
    });
    return NextResponse.json({ categories });
  } catch (e) {
    console.error("GET /api/categories error", e);
    return NextResponse.json(
      { categories: [], error: "Failed to load categories" },
      { status: 200 }
    );
  }
}
