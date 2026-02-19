import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;
        const { searchParams } = new URL(req.url);
        const dept_id = searchParams.get("dept_id");

        if (!dept_id) {
            return NextResponse.json(
                { error: "Department ID is required" },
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
            "DELETE FROM dept_about_text WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Text content deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("About Delete Text API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete text content", details: error.message },
            { status: 500 }
        );
    }
}
