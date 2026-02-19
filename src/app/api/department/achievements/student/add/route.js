import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { dept_id, title, read_more_type, read_more_value } = await req.json();

        if (!dept_id || !title || !read_more_type || !read_more_value) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        const [maxOrder] = await pool.execute(
            "SELECT COALESCE(MAX(display_order), -1) + 1 as next_order FROM dept_achievements_student WHERE dept_id = ?",
            [dept_id]
        );
        const displayOrder = maxOrder[0].next_order;

        await pool.execute(
            "INSERT INTO dept_achievements_student (dept_id, title, read_more_type, read_more_value, display_order) VALUES (?, ?, ?, ?, ?)",
            [dept_id, title, read_more_type, read_more_value, displayOrder]
        );

        return NextResponse.json(
            { success: true, message: "Student achievement added successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Student Achievement Add API Error:", error);
        return NextResponse.json(
            { error: "Failed to add achievement", details: error.message },
            { status: 500 }
        );
    }
}
