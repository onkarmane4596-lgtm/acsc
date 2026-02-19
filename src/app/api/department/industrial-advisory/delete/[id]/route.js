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

        const [existing] = await pool.execute(
            "SELECT id FROM dept_industrial_advisory WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Member not found or access denied" },
                { status: 404 }
            );
        }

        await pool.execute(
            "DELETE FROM dept_industrial_advisory WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Member deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Industrial Advisory Delete API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete member", details: error.message },
            { status: 500 }
        );
    }
}
