import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const { dept_id, name, organization, designation } = await req.json();

        if (!dept_id || !name || !organization || !designation) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Verify ownership
        const [existing] = await pool.execute(
            "SELECT id FROM dept_research_advisory WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Member not found or access denied" },
                { status: 404 }
            );
        }

        await pool.execute(
            "UPDATE dept_research_advisory SET name = ?, organization = ?, designation = ? WHERE id = ? AND dept_id = ?",
            [name, organization, designation, id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Member updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Research Advisory Update API Error:", error);
        return NextResponse.json(
            { error: "Failed to update member", details: error.message },
            { status: 500 }
        );
    }
}
