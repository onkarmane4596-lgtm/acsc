import pool from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
    try {
        const { id } = params;
        const { searchParams } = new URL(req.url);
        const dept_id = searchParams.get("dept_id");

        if (!dept_id) {
            return NextResponse.json(
                { error: "Department ID is required" },
                { status: 400 }
            );
        }

        // Get image details
        const [existing] = await pool.execute(
            "SELECT * FROM dept_about_images WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Image not found or access denied" },
                { status: 404 }
            );
        }

        // Delete file from filesystem
        try {
            const filePath = path.join(process.cwd(), "public", existing[0].image_path);
            await unlink(filePath);
        } catch (err) {
            console.error("Error deleting image file:", err);
        }

        // Delete from database
        await pool.execute(
            "DELETE FROM dept_about_images WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Image deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("About Delete Image API Error:", error);
        return NextResponse.json(
            { error: "Failed to delete image", details: error.message },
            { status: 500 }
        );
    }
}
