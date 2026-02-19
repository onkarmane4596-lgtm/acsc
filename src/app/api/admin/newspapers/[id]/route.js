import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  const { id } = await params;
  try {
    const [rows] = await db.query("SELECT * FROM newspapers WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Newspaper not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Single Newspaper Error:", error);
    return NextResponse.json({ error: "Failed to fetch newspaper" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = await params;
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const news_date = formData.get("news_date");
    const author = formData.get("author") || "Admin";
    const newFile = formData.get("file");
    const existingFilePath = formData.get("existing_file");

    let file_path = existingFilePath;
    let file_type = formData.get("existing_file_type");

    // If new file uploaded, save it and delete old one
    if (newFile && newFile.size > 0) {
      const fileExtension = newFile.name.split('.').pop().toLowerCase();
      const isPDF = fileExtension === 'pdf';
      const folderName = isPDF ? 'pdf' : 'img';
      file_type = isPDF ? 'pdf' : 'image';

      const uploadDir = path.join(process.cwd(), "public/uploads/newspaper", folderName);
      await mkdir(uploadDir, { recursive: true });

      const buffer = Buffer.from(await newFile.arrayBuffer());
      const filename = `${Date.now()}_${newFile.name}`;
      const filepath = path.join(uploadDir, filename);
      await writeFile(filepath, buffer);

      file_path = `/uploads/newspaper/${folderName}/${filename}`;

      // Delete old file
      if (existingFilePath) {
        try {
          // ensure we are deleting from public directory
          const oldPath = path.join(process.cwd(), "public", existingFilePath);
          await unlink(oldPath);
          console.log("Successfully deleted old file:", oldPath);
        } catch (err) {
          console.warn("Could not delete old file:", err);
        }
      }
    }

    await db.query(
      "UPDATE newspapers SET title = ?, news_date = ?, file_path = ?, file_type = ?, author = ? WHERE id = ?",
      [title, news_date, file_path, file_type, author, id]
    );

    return NextResponse.json({ message: "Newspaper updated successfully" });
  } catch (error) {
    console.error("PUT Newspaper Error:", error);
    return NextResponse.json({ error: "Failed to update newspaper" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  try {
    // Get file path before deleting
    const [rows] = await db.query("SELECT file_path FROM newspapers WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Newspaper not found" }, { status: 404 });

    const filePath = rows[0].file_path;

    // Delete from DB
    await db.query("DELETE FROM newspapers WHERE id = ?", [id]);

    // Delete file
    if (filePath) {
      try {
        const filepath = path.join(process.cwd(), "public", filePath);
        await unlink(filepath);
      } catch (err) {
        console.warn("Could not delete file:", err);
      }
    }

    return NextResponse.json({ message: "Newspaper deleted successfully" });
  } catch (error) {
    console.error("DELETE Newspaper Error:", error);
    return NextResponse.json({ error: "Failed to delete newspaper" }, { status: 500 });
  }
}
