
import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET - Fetch all NAAC Supportive Docs
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM naac_docs ORDER BY criteria ASC, metric_no ASC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch NAAC docs" },
      { status: 500 }
    );
  }
}
