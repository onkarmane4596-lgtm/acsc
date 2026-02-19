
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Single testimonial
export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const [rows] = await db.query("SELECT * FROM testimonials WHERE id = ?", [id]);

        if (rows.length === 0) {
            return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, data: rows[0] });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// POST - Update testimonial
export async function POST(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const name = formData.get("name");
        const designation = formData.get("designation");
        const message = formData.get("message");
        const image = formData.get("image");

        // Get old image path
        let [rows] = await db.query("SELECT image_url FROM testimonials WHERE id = ?", [id]);
        if (rows.length === 0) {
            return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
        }
        const oldImageUrl = rows[0].image_url;

        let query = "UPDATE testimonials SET name = ?, designation = ?, message = ?";
        let values = [name, designation, message];

        if (image && typeof image === 'object' && image.size > 0) {
            const uploadDir = path.join(process.cwd(), "public", "uploads", "testimonials");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const safeFileName = image.name.replace(/[^a-zA-Z0-9.]/g, "_");
            const fileName = `${timestamp}_${safeFileName}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await image.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            const imageUrl = `/uploads/testimonials/${fileName}`;
            query += ", image_url = ?";
            values.push(imageUrl);

            // Delete old image if it exists
            if (oldImageUrl) {
                try {
                    const oldPath = path.join(process.cwd(), "public", oldImageUrl);
                    await unlink(oldPath);
                } catch (err) {
                    console.warn("Old image delete failed:", err.message);
                }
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

// DELETE - Delete testimonial
export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        
        // Get image path
        const [rows] = await db.query("SELECT image_url FROM testimonials WHERE id = ?", [id]);
        if (rows.length > 0) {
            const imageUrl = rows[0].image_url;
            if (imageUrl) {
                try {
                    const absolutePath = path.join(process.cwd(), "public", imageUrl);
                    await unlink(absolutePath);
                } catch (err) {
                    console.warn("Image delete failed:", err.message);
                }
            }
        }

        await db.query("DELETE FROM testimonials WHERE id = ?", [id]);
        return NextResponse.json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
