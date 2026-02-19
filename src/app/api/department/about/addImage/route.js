import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const data = await req.formData();
        const dept_id = data.get("dept_id");
        const images = data.getAll("images");

        if (!dept_id) {
            return NextResponse.json(
                { error: "Department ID is required" },
                { status: 400 }
            );
        }

        if (!images || images.length === 0) {
            return NextResponse.json(
                { error: "At least one image is required" },
                { status: 400 }
            );
        }

        const uploadDir = path.join(process.cwd(), "public/uploads/about");
        await mkdir(uploadDir, { recursive: true });

        const uploadedPaths = [];

        for (const image of images) {
            if (image && image.name) {
                const ext = image.name.split(".").pop();
                const fileName = `${dept_id}_${Date.now()}_${Math.random().toString(36).substring(7)}.${ext}`;
                const filePath = path.join(uploadDir, fileName);
                const buffer = Buffer.from(await image.arrayBuffer());
                await writeFile(filePath, buffer);
                const dbPath = `/uploads/about/${fileName}`;
                uploadedPaths.push(dbPath);

                // Insert into database
                await pool.execute(
                    "INSERT INTO dept_about_images (dept_id, image_path) VALUES (?, ?)",
                    [dept_id, dbPath]
                );
            }
        }

        return NextResponse.json(
            { success: true, message: `${uploadedPaths.length} image(s) uploaded successfully` },
            { status: 201 }
        );
    } catch (error) {
        console.error("About Add Image API Error:", error);
        return NextResponse.json(
            { error: "Failed to upload images", details: error.message },
            { status: 500 }
        );
    }
}
