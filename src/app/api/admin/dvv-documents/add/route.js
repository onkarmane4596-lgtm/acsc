
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request) {
    try {
        const formData = await request.formData();
        const criteria = formData.get("criteria");
        const subpoint = formData.get("subpoint");
        const metric_no = formData.get("metric_no");
        const metric_name = formData.get("metric_name");
        const file = formData.get("file");

        if (!criteria || !subpoint || !metric_no || !metric_name || !file) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Upload directory
        const uploadDir = path.join(process.cwd(), "public", "uploads", "dvv-documents");
        await mkdir(uploadDir, { recursive: true });

        // Generate unique filename
        const timestamp = Date.now();
        const safeFileName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
        const fileName = `${timestamp}_${safeFileName}`;
        const filePath = path.join(uploadDir, fileName);

        // Save file
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(filePath, buffer);

        const documentPath = `/uploads/dvv-documents/${fileName}`;

        // Insert into database
        const [result] = await db.query(
            "INSERT INTO dvv_docs (criteria, subpoint, metric_no, metric_name, document_path) VALUES (?, ?, ?, ?, ?)",
            [criteria, subpoint, metric_no, metric_name, documentPath]
        );

        return NextResponse.json({
            success: true,
            message: "Document uploaded successfully",
            id: result.insertId
        });

    } catch (error) {
        console.error("Upload Error:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
