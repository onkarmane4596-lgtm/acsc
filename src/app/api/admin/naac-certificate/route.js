
import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET - Fetch all NAAC Certificates
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM naac_certificates ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch NAAC certificates" },
      { status: 500 }
    );
  }
}
