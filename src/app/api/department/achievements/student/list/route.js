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

        const [rows] = await pool.execute(
            "SELECT * FROM dept_achievements_student WHERE dept_id = ? ORDER BY display_order ASC",
            [dept_id]
        );

        return NextResponse.json(rows, { status: 200 });
    } catch (error) {
        console.error("Student Achievement List API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch achievements", details: error.message },
            { status: 500 }
        );
    }
}
