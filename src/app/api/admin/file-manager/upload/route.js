import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { writeFile } from "fs/promises";

export async function POST(req) {
    try {
        const formData = await req.formData();
        const files = formData.getAll("files");
        const relativePath = formData.get("path") || "";

        if (!files || files.length === 0) {
            return NextResponse.json({ success: false, message: "No files uploaded" }, { status: 400 });
        }

        // Prevent traversal
        if (relativePath.includes("..")) {
            return NextResponse.json({ success: false, message: "Invalid path" }, { status: 400 });
        }

        const publicDir = path.join(process.cwd(), "public");
        const uploadDir = path.join(publicDir, relativePath);

        if (!fs.existsSync(uploadDir)) {
            return NextResponse.json({ success: false, message: "Target directory does not exist" }, { status: 404 });
        }

        for (const file of files) {
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            // Sanitize filename
            const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
            const filePath = path.join(uploadDir, safeName);

            await writeFile(filePath, buffer);
        }

        return NextResponse.json({ success: true, message: "Files uploaded successfully" });

    } catch (error) {
        console.error("Upload Error:", error);
        return NextResponse.json({ success: false, message: "Failed to upload files" }, { status: 500 });
    }
}
