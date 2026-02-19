import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;

        if (!id) {
            return NextResponse.json({ error: "ID is required" }, { status: 400 });
        }

        // Get photo path to delete file
        const [rows] = await pool.query("SELECT photo_url FROM placed_students_details WHERE id = ?", [id]);
        if (rows.length > 0 && rows[0].photo_url) {
            const filePath = path.join(process.cwd(), "public", rows[0].photo_url);
            try {
                await unlink(filePath);
            } catch (err) {
                console.error("File delete failed:", err);
            }
        }

        await pool.query("DELETE FROM placed_students_details WHERE id = ?", [id]);

        return NextResponse.json({
            success: true,
            message: "Record deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting student record:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
