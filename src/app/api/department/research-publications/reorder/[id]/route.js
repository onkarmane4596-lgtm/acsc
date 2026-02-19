import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const { dept_id, direction } = await req.json();

        if (!dept_id || !direction) {
            return NextResponse.json(
                { error: "Department ID and direction are required" },
                { status: 400 }
            );
        }

        const [current] = await pool.execute(
            "SELECT * FROM dept_research_publications WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (current.length === 0) {
            return NextResponse.json(
                { error: "Publication not found or access denied" },
                { status: 404 }
            );
        }

        const currentOrder = current[0].display_order;

        let adjacentQuery;
        if (direction === "up") {
            adjacentQuery = "SELECT * FROM dept_research_publications WHERE dept_id = ? AND display_order < ? ORDER BY display_order DESC LIMIT 1";
        } else {
            adjacentQuery = "SELECT * FROM dept_research_publications WHERE dept_id = ? AND display_order > ? ORDER BY display_order ASC LIMIT 1";
        }

        const [adjacent] = await pool.execute(adjacentQuery, [dept_id, currentOrder]);

        if (adjacent.length === 0) {
            return NextResponse.json(
                { error: "Cannot move in that direction" },
                { status: 400 }
            );
        }

        const adjacentOrder = adjacent[0].display_order;

        await pool.execute(
            "UPDATE dept_research_publications SET display_order = ? WHERE id = ?",
            [adjacentOrder, id]
        );

        await pool.execute(
            "UPDATE dept_research_publications SET display_order = ? WHERE id = ?",
            [currentOrder, adjacent[0].id]
        );

        return NextResponse.json(
            { success: true, message: "Order updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Research Publications Reorder API Error:", error);
        return NextResponse.json(
            { error: "Failed to reorder", details: error.message },
            { status: 500 }
        );
    }
}
