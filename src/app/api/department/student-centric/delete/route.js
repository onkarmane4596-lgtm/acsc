import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return Response.json({ error: "ID is required" }, { status: 400 });
        }

        // Get file path to delete it
        const [rows] = await pool.execute(
            "SELECT pdf_url FROM student_centric_activities WHERE id = ?",
            [id]
        );

        if (rows.length > 0 && rows[0].pdf_url) {
            try {
                const filePath = path.join(process.cwd(), "public", rows[0].pdf_url);
                await unlink(filePath);
            } catch (err) {
                console.error("File deletion error:", err);
                // Continue with DB deletion even if file delete fails
            }
        }

        await pool.execute("DELETE FROM student_centric_activities WHERE id = ?", [id]);

        return Response.json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        return Response.json({ error: "Database error" }, { status: 500 });
    }
}
