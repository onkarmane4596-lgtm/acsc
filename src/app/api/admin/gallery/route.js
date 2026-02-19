import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM gallery ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Gallery Error:", error);
    return NextResponse.json({ error: "Failed to fetch gallery" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const academic_year = formData.get("academic_year");
    const event_name = formData.get("event_name");
    const author = formData.get("author") || "Admin";
    const image = formData.get("image");

    if (!academic_year || !event_name || !image) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Save image
    const uploadDir = path.join(process.cwd(), "public/uploads/photo_gallery/img");
    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await image.arrayBuffer());
    const filename = `${Date.now()}_${image.name}`;
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    const image_path = `/uploads/photo_gallery/img/${filename}`;

    // Insert into DB
    const [result] = await db.query(
      "INSERT INTO gallery (title, academic_year, event_name, image_path, author) VALUES (?, ?, ?, ?, ?)",
      [title, academic_year, event_name, image_path, author]
    );

    return NextResponse.json({ id: result.insertId, message: "Photo added successfully" });
  } catch (error) {
    console.error("POST Gallery Error:", error);
    return NextResponse.json({ error: "Failed to add photo" }, { status: 500 });
  }
}
