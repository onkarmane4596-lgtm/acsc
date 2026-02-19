
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";

// GET - Fetch single DVV Doc
export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const [rows] = await db.query("SELECT * FROM dvv_docs WHERE id = ?", [id]);

        if (rows.length === 0) {
            return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: rows[0] });
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json({ success: false, error: "Failed to fetch document" }, { status: 500 });
    }
}

// POST - Update DVV Doc (using POST for multipart form data usually easier)
export async function POST(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        
        const criteria = formData.get("criteria");
        const subpoint = formData.get("subpoint");
        const metric_no = formData.get("metric_no");
        const metric_name = formData.get("metric_name");
        const file = formData.get("file");

        // Get existing document to check if we need to delete old file
        const [existing] = await db.query("SELECT document_path FROM dvv_docs WHERE id = ?", [id]);
        if (existing.length === 0) {
            return NextResponse.json({ success: false, error: "Document not found" }, { status: 404 });
        }

        let documentPath = existing[0].document_path;

        if (file && file.size > 0 && typeof file !== 'string') {
            // New file uploaded
            const uploadDir = path.join(process.cwd(), "public", "uploads", "dvv-documents");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const safeFileName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
            const fileName = `${timestamp}_${safeFileName}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            // Delete old file
            try {
                const oldFilePath = path.join(process.cwd(), "public", existing[0].document_path);
                await unlink(oldFilePath);
            } catch (e) {
                console.error("Old file deletion failed:", e);
            }

            documentPath = `/uploads/dvv-documents/${fileName}`;
        }

        await db.query(
            "UPDATE dvv_docs SET criteria = ?, subpoint = ?, metric_no = ?, metric_name = ?, document_path = ? WHERE id = ?",
            [criteria, subpoint, metric_no, metric_name, documentPath, id]
        );

        return NextResponse.json({ success: true, message: "Document updated successfully" });

    } catch (error) {
        console.error("Update Error:", error);
        return NextResponse.json({ success: false, error: error.message || "Failed to update document" }, { status: 500 });
    }
}
