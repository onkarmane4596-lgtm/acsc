import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const { dept_id, title, read_more_type, read_more_value } = await req.json();

        if (!dept_id || !title || !read_more_type || !read_more_value) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        const [existing] = await pool.execute(
            "SELECT id FROM dept_achievements_student WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Achievement not found or access denied" },
                { status: 404 }
            );
        }

        await pool.execute(
            "UPDATE dept_achievements_student SET title = ?, read_more_type = ?, read_more_value = ? WHERE id = ? AND dept_id = ?",
            [title, read_more_type, read_more_value, id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Achievement updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Student Achievement Update API Error:", error);
        return NextResponse.json(
            { error: "Failed to update achievement", details: error.message },
            { status: 500 }
        );
    }
}
