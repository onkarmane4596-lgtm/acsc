
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch all DVV Docs
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM dvv_docs ORDER BY academic_year DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch DVV docs" },
      { status: 500 }
    );
  }
}

// POST - Create new DVV Doc
export async function POST(request) {
  try {
    const formData = await request.formData();
    const academic_year = formData.get("academic_year");
    const title = formData.get("title");
    const pdfFile = formData.get("file");

    if (!academic_year || !title || !pdfFile) {
      return NextResponse.json(
        { success: false, error: "Year, Title and PDF file are required" },
        { status: 400 }
      );
    }

    // Create upload directory: uploads/dvv
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "dvv"
    );
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, "_")}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer(); // Get file buffer
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/dvv/${fileName}`;

    const [result] = await db.query(
      "INSERT INTO dvv_docs (academic_year, title, file_url) VALUES (?, ?, ?)",
      [academic_year, title, pdfUrl]
    );

    return NextResponse.json({
      success: true,
      message: "DVV Doc added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error adding DVV Doc:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add DVV Doc" },
      { status: 500 }
    );
  }
}
