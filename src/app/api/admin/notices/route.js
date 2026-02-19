import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM notices ORDER BY notice_date DESC, created_at DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Notices Error:", error);
    return NextResponse.json({ error: "Failed to fetch notices" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const category = formData.get("category");
    const author = formData.get("author");
    const notice_date = formData.get("notice_date");
    const image = formData.get("image");
    const pdf = formData.get("pdf");

    let imagePath = null;
    let pdfPath = null;
    const uploadDir = path.join(process.cwd(), "public", "uploads", "notices");

    // Ensure upload directory exists
    try { await mkdir(uploadDir, { recursive: true }); } catch (e) {}

    if (image && typeof image !== "string") {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${image.name.replace(/\s+/g, "_")}`;
      imagePath = `/uploads/notices/${filename}`;
      await writeFile(path.join(uploadDir, filename), buffer);
    }

    if (pdf && typeof pdf !== "string") {
      const bytes = await pdf.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${pdf.name.replace(/\s+/g, "_")}`;
      pdfPath = `/uploads/notices/${filename}`;
      await writeFile(path.join(uploadDir, filename), buffer);
    }

    const [result] = await db.query(
      "INSERT INTO notices (title, category, author, notice_date, image_path, pdf_path) VALUES (?, ?, ?, ?, ?, ?)",
      [title, category, author, notice_date, imagePath, pdfPath]
    );

    return NextResponse.json({ message: "Notice added successfully", id: result.insertId });
  } catch (error) {
    console.error("POST Notice Error:", error);
    return NextResponse.json({ error: "Failed to add notice" }, { status: 500 });
  }
}
