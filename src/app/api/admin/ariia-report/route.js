import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch all ARIIA records
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM ariia_records ORDER BY academic_year DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch ARIIA records" },
      { status: 500 }
    );
  }
}

// POST - Create new ARIIA record
export async function POST(request) {
  try {
    const formData = await request.formData();
    const academic_year = formData.get("academic_year");
    const ranking = formData.get("ranking");
    const pdfFile = formData.get("file");

    if (!academic_year || !pdfFile) {
      return NextResponse.json(
        { success: false, error: "Academic year and PDF file are required" },
        { status: 400 }
      );
    }

    // Create upload directory: uploads/ariia/pdf
    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "ariia",
      "pdf"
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

    const pdfUrl = `/uploads/ariia/pdf/${fileName}`;

    const [result] = await db.query(
      "INSERT INTO ariia_records (academic_year, ranking, report_url) VALUES (?, ?, ?)",
      [academic_year, ranking, pdfUrl]
    );

    return NextResponse.json({
      success: true,
      message: "ARIIA record added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error adding ARIIA record:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add ARIIA record" },
      { status: 500 }
    );
  }
}
