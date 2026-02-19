
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch all testimonials
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM testimonials ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}

// POST - Create new testimonial
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get("name");
    const designation = formData.get("designation");
    const message = formData.get("message");
    const image = formData.get("image");

    if (!name || !designation || !message) {
      return NextResponse.json(
        { success: false, error: "Name, Designation and Message are required" },
        { status: 400 }
      );
    }

    let imageUrl = null;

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

      imageUrl = `/uploads/testimonials/${fileName}`;
    }

    const [result] = await db.query(
      "INSERT INTO testimonials (name, designation, message, image_url) VALUES (?, ?, ?, ?)",
      [name, designation, message, imageUrl]
    );

    return NextResponse.json({
      success: true,
      message: "Testimonial added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error adding testimonial:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add testimonial" },
      { status: 500 }
    );
  }
}
