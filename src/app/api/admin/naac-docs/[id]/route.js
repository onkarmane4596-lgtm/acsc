
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch single NAAC record
export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const [rows] = await db.query("SELECT * FROM naac_docs WHERE id = ?", [id]);

        if (rows.length === 0) {
            return NextResponse.json({ error: "Record not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: rows[0] });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// POST - Update NAAC record
export async function POST(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const criteria = formData.get("criteria");
        const subpoint = formData.get("subpoint");
        const metric_no = formData.get("metric_no");
        const metric_name = formData.get("metric_name");
        const file = formData.get("file");

        // Get old file path
        let [rows] = await db.query("SELECT file_url FROM naac_docs WHERE id = ?", [id]);
        if (rows.length === 0) {
            return NextResponse.json({ error: "Record not found" }, { status: 404 });
        }
        const oldFileUrl = rows[0].file_url;

        let query = "UPDATE naac_docs SET criteria = ?, subpoint = ?, metric_no = ?, metric_name = ?";
        let values = [criteria, subpoint, metric_no, metric_name];

        if (file && typeof file === 'object' && file.size > 0) {
            const uploadDir = path.join(process.cwd(), "public", "uploads", "naac", "docs");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const safeFileName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
            const fileName = `${timestamp}_${safeFileName}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            const fileUrl = `/uploads/naac/docs/${fileName}`;
            query += ", file_url = ?";
            values.push(fileUrl);

            // Delete old file
            try {
                const oldPath = path.join(process.cwd(), "public", oldFileUrl);
                await unlink(oldPath);
            } catch (err) {
                console.warn("Old file delete failed:", err.message);
            }
        }

        query += " WHERE id = ?";
        values.push(id);

        await db.query(query, values);

        return NextResponse.json({ success: true, message: "Updated successfully" });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// DELETE - Delete NAAC record
export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        
        // Get file path
        const [rows] = await db.query("SELECT file_url FROM naac_docs WHERE id = ?", [id]);
        if (rows.length > 0) {
            const fileUrl = rows[0].file_url;
            try {
                const absolutePath = path.join(process.cwd(), "public", fileUrl);
                await unlink(absolutePath);
            } catch (err) {
                console.warn("File delete failed:", err.message);
            }
        }

        await db.query("DELETE FROM naac_docs WHERE id = ?", [id]);
        return NextResponse.json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
