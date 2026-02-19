import { NextResponse } from "next/server";
import db from "@/lib/db";

export const dynamic = 'force-dynamic';

// GET all slider images
export async function GET() {
    console.log("GET /api/slides request received");
    try {
        const [slides] = await db.query("SELECT id, title, image_path, author, created_at, updated_at FROM home_slider ORDER BY created_at DESC");
        return NextResponse.json({ success: true, data: slides });
    } catch (error) {
        console.error("Error fetching slider images:", error);

        // Handle missing table
        if (error.code === 'ER_NO_SUCH_TABLE' || error.errno === 1146) {
            return NextResponse.json({ success: true, data: [] });
        }

        return NextResponse.json(
            { success: false, message: "Error fetching slider images: " + error.message },
            { status: 500 }
        );
    }
}
