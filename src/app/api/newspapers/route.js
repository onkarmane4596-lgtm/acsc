export const runtime = "nodejs"; // 🔥 REQUIRED for MySQL
export const dynamic = "force-dynamic";

import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  console.log("GET /api/newspapers request received");

  try {
    const [rows] = await db.query(`
      SELECT 
        id, 
        title, 
        news_date, 
        file_path, 
        file_type, 
        author, 
        created_at, 
        updated_at 
      FROM newspapers
      ORDER BY news_date DESC
    `);

    return NextResponse.json({
      success: true,
      data: rows,
    });

  } catch (error) {
    console.error("Database Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
