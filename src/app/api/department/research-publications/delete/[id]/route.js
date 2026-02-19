import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";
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

        // Get publication details to delete PDF if exists
        const [existing] = await pool.execute(
            "SELECT * FROM dept_research_publications WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Publication not found or access denied" },
                { status: 404 }
            );
        }

        // Delete PDF file if exists
        if (existing[0].pdf_path) {
            try {
                const filePath = path.join(process.cwd(), "public", existing[0].pdf_path);
                await unlink(filePath);
            } catch (err) {
                console.error("Error deleting PDF file:", err);
            }
        }

        await pool.execute(
            "DELETE FROM dept_research_publications WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Publication deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Research Publications Delete API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete publication", details: error.message },
            { status: 500 }
        );
    }
}
