import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { dept_id, content } = await req.json();

        if (!dept_id || !content) {
            return NextResponse.json(
                { error: "Department ID and content are required" },
                { status: 400 }
            );
        }

        await pool.execute(
            "INSERT INTO dept_about_text (dept_id, content) VALUES (?, ?)",
            [dept_id, content]
        );

        return NextResponse.json(
            { success: true, message: "Text content added successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("About Add Text API Error:", error);
        return NextResponse.json(
            { error: "Failed to add text content", details: error.message },
            { status: 500 }
        );
    }
}
