import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { dept_id, name, organization, designation } = await req.json();

        if (!dept_id || !name || !organization || !designation) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        const [maxOrder] = await pool.execute(
            "SELECT COALESCE(MAX(display_order), -1) + 1 as next_order FROM dept_industrial_advisory WHERE dept_id = ?",
            [dept_id]
        );
        const displayOrder = maxOrder[0].next_order;

        await pool.execute(
            "INSERT INTO dept_industrial_advisory (dept_id, name, organization, designation, display_order) VALUES (?, ?, ?, ?, ?)",
            [dept_id, name, organization, designation, displayOrder]
        );

        return NextResponse.json(
            { success: true, message: "Industrial advisory member added successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Industrial Advisory Add API Error:", error);
        return NextResponse.json(
            { error: "Failed to add member", details: error.message },
            { status: 500 }
        );
    }
}
