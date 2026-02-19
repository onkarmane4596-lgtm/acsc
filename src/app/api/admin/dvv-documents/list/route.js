
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
    try {
        const [rows] = await db.query(
            "SELECT * FROM dvv_docs ORDER BY created_at DESC"
        );
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Fetch Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to fetch documents" },
            { status: 500 }
        );
    }
}
