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

        // Get file path
        const [rows] = await pool.execute(
            "SELECT pdf_url FROM workshops_conferences WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json({ error: "Record not found" }, { status: 404 });
        }

        const { pdf_url } = rows[0];

        // Delete from DB
        await pool.execute("DELETE FROM workshops_conferences WHERE id = ?", [id]);

        // Delete file from filesystem
        if (pdf_url) {
            try {
                const filePath = path.join(process.cwd(), "public", pdf_url);
                await unlink(filePath);
            } catch (e) {
                console.warn("File not found or mismatch:", pdf_url);
            }
        }

        return Response.json({ success: true, message: "Deleted successfully" });
    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
