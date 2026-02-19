
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch Single DVV Doc by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      "SELECT * FROM dvv_docs WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Doc not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching DVV Doc:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch doc" },
      { status: 500 }
    );
  }
}

// PUT - Update DVV Doc
export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const academic_year = formData.get("academic_year");
        const title = formData.get("title");
        const pdfFile = formData.get("file"); // Optional new file

        if (!academic_year || !title) {
            return NextResponse.json(
                { success: false, error: "Year and Title are required" },
                { status: 400 }
            );
        }

        let query = "UPDATE dvv_docs SET academic_year = ?, title = ?";
        let values = [academic_year, title];

        if (pdfFile && typeof pdfFile === 'object') {
             // New file logic
            const uploadDir = path.join(process.cwd(),"public","uploads","dvv");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, "_")}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await pdfFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            const pdfUrl = `/uploads/dvv/${fileName}`;

            // Add to query
            query += ", file_url = ?";
            values.push(pdfUrl);
        }

        query += " WHERE id = ?";
        values.push(id);

        await db.query(query, values);

        return NextResponse.json({
            success: true,
            message: "DVV Doc updated successfully",
        });

    } catch (error) {
        console.error("Error updating DVV Doc:", error);
        return NextResponse.json(
            { success: false, error: "Failed to update doc" },
            { status: 500 }
        );
    }
}

// DELETE - Remove DVV Doc
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get file path before deleting record
    const [rows] = await db.query(
      "SELECT file_url FROM dvv_docs WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Record not found" },
        { status: 404 }
      );
    }

    const fileUrl = rows[0].file_url;
    const relativePath = fileUrl.startsWith("/") ? fileUrl.slice(1) : fileUrl;
    const absolutePath = path.join(process.cwd(), "public", relativePath);

    // Delete file from filesystem
    try {
      await unlink(absolutePath);
    } catch (err) {
      console.warn("Failed to delete file:", err.message);
    }

    // Delete database record
    await db.query("DELETE FROM dvv_docs WHERE id = ?", [id]);

    return NextResponse.json({
      success: true,
      message: "DVV Doc deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting DVV Doc:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete doc" },
      { status: 500 }
    );
  }
}
