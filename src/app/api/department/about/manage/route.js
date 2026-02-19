import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const dept_id = searchParams.get("dept_id");

        if (!dept_id) {
            return NextResponse.json(
                { error: "Department ID is required" },
                { status: 400 }
            );
        }

        // Fetch images
        const [images] = await pool.execute(
            "SELECT * FROM dept_about_images WHERE dept_id = ? ORDER BY created_at DESC",
            [dept_id]
        );

        // Fetch text content
        const [texts] = await pool.execute(
            "SELECT * FROM dept_about_text WHERE dept_id = ? ORDER BY created_at DESC",
            [dept_id]
        );

        return NextResponse.json(
            { images, texts },
            { status: 200 }
        );
    } catch (error) {
        console.error("About Manage API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch about content", details: error.message },
            { status: 500 }
        );
    }
}
