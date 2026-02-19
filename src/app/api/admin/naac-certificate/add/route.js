
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request) {
    try {
        const formData = await request.formData();
        const cycle_name = formData.get("cycle_name");
        const cgpa_points = formData.get("cgpa_points");
        const file = formData.get("file");

        if (!cycle_name || !cgpa_points || !file) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Upload directory
        const uploadDir = path.join(process.cwd(), "public", "uploads", "naac", "certificates");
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

        const fileUrl = `/uploads/naac/certificates/${fileName}`;

        // Generate a title
        const title = `NAAC Certificate - ${cycle_name}`;

        // Insert into database
        const [result] = await db.query(
            "INSERT INTO naac_certificates (title, cycle, cgpa, file_url, file_path) VALUES (?, ?, ?, ?, ?)",
            [title, cycle_name, cgpa_points, fileUrl, fileUrl]
        );

        return NextResponse.json({
            success: true,
            message: "Certificate uploaded successfully",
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
