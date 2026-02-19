import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const { dept_id, content } = await req.json();

        if (!dept_id || !content) {
            return NextResponse.json(
                { error: "Department ID and content are required" },
                { status: 400 }
            );
        }

        // Verify ownership
        const [existing] = await pool.execute(
            "SELECT id FROM dept_about_text WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Text content not found or access denied" },
                { status: 404 }
            );
        }

        await pool.execute(
            "UPDATE dept_about_text SET content = ? WHERE id = ? AND dept_id = ?",
            [content, id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Text content updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("About Update Text API Error:", error);
        return NextResponse.json(
            { error: "Failed to update text content", details: error.message },
            { status: 500 }
        );
    }
}
