import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM popups ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Popups Error:", error);
    return NextResponse.json({ error: "Failed to fetch popups" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    let formData;
    try {
      formData = await req.formData();
    } catch (e) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    const title = formData.get("title");
    const is_active = formData.get("is_active") === "true";
    const author = formData.get("author") || "Admin";
    const image = formData.get("image");

    if (!title || !image || typeof image === "string") {
      return NextResponse.json({ error: "Title and Image are required" }, { status: 400 });
    }

    // Save image
    const uploadDir = path.join(process.cwd(), "public", "uploads", "pop", "img");
    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await image.arrayBuffer());
    const filename = `${Date.now()}_${image.name.replace(/\s+/g, "_")}`;
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    const image_path = `/uploads/pop/img/${filename}`;

    // Insert into DB
    const [result] = await db.query(
      "INSERT INTO popups (title, image_path, is_active, author) VALUES (?, ?, ?, ?)",
      [title, image_path, is_active, author]
    );

    return NextResponse.json({ 
      id: result.insertId, 
      message: "Popup added successfully",
      image_path 
    });
  } catch (error) {
    console.error("POST Popup Error:", error);
    return NextResponse.json({ 
      error: "Internal Server Error", 
      details: error.message 
    }, { status: 500 });
  }
}
