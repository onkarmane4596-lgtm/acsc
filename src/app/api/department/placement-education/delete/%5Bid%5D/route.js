import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;

        if (!id) {
            return NextResponse.json({ error: "ID is required" }, { status: 400 });
        }

        await pool.query("DELETE FROM placement_higher_education WHERE id = ?", [id]);

        return NextResponse.json({
            success: true,
            message: "Record deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting placement data:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
