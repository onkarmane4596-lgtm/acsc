import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  const { id } = await params;
  try {
    const [rows] = await db.query("SELECT * FROM gallery WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Photo not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Single Gallery Error:", error);
    return NextResponse.json({ error: "Failed to fetch photo" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = await params;
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const academic_year = formData.get("academic_year");
    const event_name = formData.get("event_name");
    const author = formData.get("author") || "Admin";
    const newImage = formData.get("image");
    const existingImagePath = formData.get("existing_image");

    let image_path = existingImagePath;

    // If new image uploaded, save it and delete old one
    if (newImage && newImage.size > 0) {
      const uploadDir = path.join(process.cwd(), "public/uploads/photo_gallery/img");
      await mkdir(uploadDir, { recursive: true });

      const buffer = Buffer.from(await newImage.arrayBuffer());
      const filename = `${Date.now()}_${newImage.name}`;
      const filepath = path.join(uploadDir, filename);
      await writeFile(filepath, buffer);

      image_path = `/uploads/photo_gallery/img/${filename}`;

      // Delete old image
      if (existingImagePath) {
        try {
          const oldPath = path.join(process.cwd(), "public", existingImagePath);
          await unlink(oldPath);
        } catch (err) {
          console.warn("Could not delete old image:", err);
        }
      }
    }

    await db.query(
      "UPDATE gallery SET title = ?, academic_year = ?, event_name = ?, image_path = ?, author = ? WHERE id = ?",
      [title, academic_year, event_name, image_path, author, id]
    );

    return NextResponse.json({ message: "Photo updated successfully" });
  } catch (error) {
    console.error("PUT Gallery Error:", error);
    return NextResponse.json({ error: "Failed to update photo" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  try {
    // Get image path before deleting
    const [rows] = await db.query("SELECT image_path FROM gallery WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Photo not found" }, { status: 404 });

    const imagePath = rows[0].image_path;

    // Delete from DB
    await db.query("DELETE FROM gallery WHERE id = ?", [id]);

    // Delete file
    if (imagePath) {
      try {
        const filepath = path.join(process.cwd(), "public", imagePath);
        await unlink(filepath);
      } catch (err) {
        console.warn("Could not delete image file:", err);
      }
    }

    return NextResponse.json({ message: "Photo deleted successfully" });
  } catch (error) {
    console.error("DELETE Gallery Error:", error);
    return NextResponse.json({ error: "Failed to delete photo" }, { status: 500 });
  }
}
