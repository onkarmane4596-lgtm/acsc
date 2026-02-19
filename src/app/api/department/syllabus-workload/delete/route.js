import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return Response.json(
                { error: "Syllabus ID is required" },
                { status: 400 }
            );
        }

        // Get file path before deleting from database
        const [rows] = await pool.execute(
            "SELECT file_url FROM syllabus_workload WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json(
                { error: "Syllabus not found" },
                { status: 404 }
            );
        }

        const fileUrl = rows[0].file_url;

        // Delete from database
        await pool.execute("DELETE FROM syllabus_workload WHERE id = ?", [id]);

        // Delete file from filesystem
        try {
            const filePath = path.join(process.cwd(), "public", fileUrl);
            await unlink(filePath);
            console.log("File deleted:", filePath);
        } catch (fileErr) {
            console.error("Error deleting file:", fileErr);
            // Continue even if file deletion fails
        }

        return Response.json({
            success: true,
            message: "Syllabus deleted successfully",
        });

    } catch (err) {
        console.error("=== DELETE SYLLABUS-WORKLOAD API ERROR ===");
        console.error("Error:", err);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
