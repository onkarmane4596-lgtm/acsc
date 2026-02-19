import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return Response.json(
                { error: "Diploma course ID is required" },
                { status: 400 }
            );
        }

        const [rows] = await pool.execute(
            "SELECT file_url FROM diploma_course WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json(
                { error: "Diploma course not found" },
                { status: 404 }
            );
        }

        const fileUrl = rows[0].file_url;

        await pool.execute("DELETE FROM diploma_course WHERE id = ?", [id]);

        try {
            const filePath = path.join(process.cwd(), "public", fileUrl);
            await unlink(filePath);
            console.log("File deleted:", filePath);
        } catch (fileErr) {
            console.error("Error deleting file:", fileErr);
        }

        return Response.json({
            success: true,
            message: "Diploma course deleted successfully",
        });

    } catch (err) {
        console.error("=== DELETE DIPLOMA COURSE API ERROR ===");
        console.error("Error:", err);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
