
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

export async function DELETE(request, { params }) {
    try {
        const { id } = await params;

        // Get file path first
        const [rows] = await db.query("SELECT document_path FROM dvv_docs WHERE id = ?", [id]);
        
        if (rows.length === 0) {
            return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
        }

        const documentPath = rows[0].document_path;
        
        // Delete from database
        await db.query("DELETE FROM dvv_docs WHERE id = ?", [id]);

        // Attempt to delete file
        try {
            const fullPath = path.join(process.cwd(), "public", documentPath);
            await unlink(fullPath);
        } catch (fileError) {
            console.error("Error deleting file:", fileError);
            // We still return success because the DB record is gone
        }

        return NextResponse.json({ success: true, message: "Document deleted successfully" });

    } catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to delete document" },
            { status: 500 }
        );
    }
}
