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

        // Get file paths to delete
        const [rows] = await pool.execute(
            "SELECT academic_calendar_url, time_table_url FROM academic_calendar WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json({ error: "Record not found" }, { status: 404 });
        }

        const { academic_calendar_url, time_table_url } = rows[0];

        // Delete from DB
        await pool.execute("DELETE FROM academic_calendar WHERE id = ?", [id]);

        // Delete files from filesystem
        const deleteFile = async (url) => {
            if (url) {
                try {
                    const filePath = path.join(process.cwd(), "public", url);
                    await unlink(filePath);
                    console.log("Deleted file:", filePath);
                } catch (e) {
                    console.warn("File not found or mismatch:", url);
                }
            }
        };

        await deleteFile(academic_calendar_url);
        await deleteFile(time_table_url);

        return Response.json({ success: true, message: "Deleted successfully" });
    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
