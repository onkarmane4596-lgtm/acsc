import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  const { id } = await params;
  try {
    const [rows] = await db.query("SELECT * FROM popups WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Popup not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Single Popup Error:", error);
    return NextResponse.json({ error: "Failed to fetch popup" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = await params;
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const is_active = formData.get("is_active") === "true";
    const author = formData.get("author") || "Admin";
    const newImage = formData.get("image");
    const existingImagePath = formData.get("existing_image");

    let image_path = existingImagePath;

    // If new image uploaded, save it and delete old one
    if (newImage && newImage.size > 0) {
      const uploadDir = path.join(process.cwd(), "public/uploads/pop/img");
      await mkdir(uploadDir, { recursive: true });

      const buffer = Buffer.from(await newImage.arrayBuffer());
      const filename = `${Date.now()}_${newImage.name}`;
      const filepath = path.join(uploadDir, filename);
      await writeFile(filepath, buffer);

      image_path = `/uploads/pop/img/${filename}`;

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
      "UPDATE popups SET title = ?, image_path = ?, is_active = ?, author = ? WHERE id = ?",
      [title, image_path, is_active, author, id]
    );

    return NextResponse.json({ message: "Popup updated successfully" });
  } catch (error) {
    console.error("PUT Popup Error:", error);
    return NextResponse.json({ error: "Failed to update popup" }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  const { id } = await params;
  try {
    const { is_active } = await req.json();
    await db.query("UPDATE popups SET is_active = ? WHERE id = ?", [is_active, id]);
    return NextResponse.json({ message: "Popup status updated successfully" });
  } catch (error) {
    console.error("PATCH Popup Error:", error);
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  try {
    // Get image path before deleting
    const [rows] = await db.query("SELECT image_path FROM popups WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Popup not found" }, { status: 404 });

    const imagePath = rows[0].image_path;

    // Delete from DB
    await db.query("DELETE FROM popups WHERE id = ?", [id]);

    // Delete file
    if (imagePath) {
      try {
        const filepath = path.join(process.cwd(), "public", imagePath);
        await unlink(filepath);
      } catch (err) {
        console.warn("Could not delete image file:", err);
      }
    }

    return NextResponse.json({ message: "Popup deleted successfully" });
  } catch (error) {
    console.error("DELETE Popup Error:", error);
    return NextResponse.json({ error: "Failed to delete popup" }, { status: 500 });
  }
}
