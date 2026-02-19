import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink } from "fs/promises";
import path from "path";

// GET - Fetch Single ARIIA Record by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      "SELECT * FROM ariia_records WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Record not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching ARIIA record:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch record" },
      { status: 500 }
    );
  }
}


// PUT - Update ARIIA record
import { writeFile, mkdir } from "fs/promises";

export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const academic_year = formData.get("academic_year");
        const ranking = formData.get("ranking");
        const pdfFile = formData.get("file"); // Optional new file

        if (!academic_year) {
            return NextResponse.json(
                { success: false, error: "Academic year is required" },
                { status: 400 }
            );
        }

        let query = "UPDATE ariia_records SET academic_year = ?, ranking = ?";
        let values = [academic_year, ranking];

        if (pdfFile && typeof pdfFile === 'object') {
             // New file logic
            const uploadDir = path.join(process.cwd(),"public","uploads","ariia","pdf");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, "_")}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await pdfFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            const pdfUrl = `/uploads/ariia/pdf/${fileName}`;

            // Add to query
            query += ", report_url = ?";
            values.push(pdfUrl);

            // TODO: Optionally delete old file here if strict cleanup is needed
        }

        query += " WHERE id = ?";
        values.push(id);

        await db.query(query, values);

        return NextResponse.json({
            success: true,
            message: "ARIIA record updated successfully",
        });

    } catch (error) {
        console.error("Error updating ARIIA record:", error);
        return NextResponse.json(
            { success: false, error: "Failed to update record" },
            { status: 500 }
        );
    }
}
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get file path before deleting record
    const [rows] = await db.query(
      "SELECT report_url FROM ariia_records WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Record not found" },
        { status: 404 }
      );
    }

    const fileUrl = rows[0].report_url;
    // fileUrl is like /uploads/ariia/pdf/filename.pdf
    // We need absolute path to delete it
    // Remove leading slash
    const relativePath = fileUrl.startsWith("/") ? fileUrl.slice(1) : fileUrl;
    const absolutePath = path.join(process.cwd(), "public", relativePath);

    // Delete file from filesystem
    try {
      await unlink(absolutePath);
    } catch (err) {
      console.warn("Failed to delete file:", err.message);
      // Continue deleting database record even if file delete fails
    }

    // Delete database record
    await db.query("DELETE FROM ariia_records WHERE id = ?", [id]);

    return NextResponse.json({
      success: true,
      message: "ARIIA record deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting ARIIA record:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete record" },
      { status: 500 }
    );
  }
}
