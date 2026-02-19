import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  const { id } = params;
  try {
    const [rows] = await db.query("SELECT * FROM home_slider WHERE id = ?", [id]);
    if (rows.length === 0) {
      return NextResponse.json({ error: "Slider not found" }, { status: 404 });
    }
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Slider Error:", error);
    return NextResponse.json({ error: "Failed to fetch slider" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = params;
  try {
    const formData = await req.formData();
    const title = formData.get("title") || "";
    const image = formData.get("image");

    const [existing] = await db.query("SELECT * FROM home_slider WHERE id = ?", [id]);
    if (existing.length === 0) {
      return NextResponse.json({ error: "Slider not found" }, { status: 404 });
    }

    let image_path = existing[0].image_path;

    if (image && typeof image !== "string") {
      // New image uploaded
      const uploadDir = path.join(process.cwd(), "public", "uploads", "home page sider", "img");
      await mkdir(uploadDir, { recursive: true });
      
      const buffer = Buffer.from(await image.arrayBuffer());
      const filename = `${Date.now()}_${image.name.replace(/\s+/g, '_')}`;
      const filepath = path.join(uploadDir, filename);
      await writeFile(filepath, buffer);

      // Delete old image if it exists
      if (existing[0].image_path) {
        const oldPath = path.join(process.cwd(), "public", existing[0].image_path);
        try {
          await unlink(oldPath);
        } catch (e) {
          console.warn("Could not delete old image:", e);
        }
      }
      image_path = `/uploads/home page sider/img/${filename}`;
    }

    await db.query(
      "UPDATE home_slider SET title = ?, image_path = ? WHERE id = ?",
      [title, image_path, id]
    );

    return NextResponse.json({ message: "Slider updated successfully" });
  } catch (error) {
    console.error("PUT Slider Error:", error);
    return NextResponse.json({ error: "Failed to update slider" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = params;
  try {
    const [existing] = await db.query("SELECT * FROM home_slider WHERE id = ?", [id]);
    if (existing.length === 0) {
      return NextResponse.json({ error: "Slider not found" }, { status: 404 });
    }

    // Delete image file
    if (existing[0].image_path) {
        const imagePath = path.join(process.cwd(), "public", existing[0].image_path);
        try {
          await unlink(imagePath);
        } catch (e) {
          console.warn("Could not delete image file:", e);
        }
    }

    await db.query("DELETE FROM home_slider WHERE id = ?", [id]);
    return NextResponse.json({ message: "Slider deleted successfully" });
  } catch (error) {
    console.error("DELETE Slider Error:", error);
    return NextResponse.json({ error: "Failed to delete slider" }, { status: 500 });
  }
}
