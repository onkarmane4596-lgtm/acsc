
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

// GET - Fetch Single NAAC Certificate by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      "SELECT * FROM naac_certificates WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Certificate not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching NAAC Certificate:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch certificate" },
      { status: 500 }
    );
  }
}

// POST - Update NAAC Certificate (using POST for multipart support)
export async function POST(request, { params }) {
    try {
        const { id } = await params;
        const formData = await request.formData();
        const cycle_name = formData.get("cycle_name");
        const cgpa_points = formData.get("cgpa_points");
        const pdfFile = formData.get("file"); // Optional new file

        if (!cycle_name || !cgpa_points) {
            return NextResponse.json(
                { success: false, error: "Cycle Name and CGPA are required" },
                { status: 400 }
            );
        }

        // Get old file path to delete if replaced
        let [rows] = await db.query("SELECT file_url FROM naac_certificates WHERE id = ?", [id]);
        if (rows.length === 0) {
             return NextResponse.json({ success: false, error: "Record not found" }, { status: 404 });
        }
        const oldFileUrl = rows[0].file_url;

        let query = "UPDATE naac_certificates SET cycle_name = ?, cgpa_points = ?";
        let values = [cycle_name, cgpa_points];

        if (pdfFile && typeof pdfFile === 'object' && pdfFile.size > 0) {
             // New file logic
            const uploadDir = path.join(process.cwd(),"public","uploads","naac","certificates");
            await mkdir(uploadDir, { recursive: true });

            const timestamp = Date.now();
            const safeFileName = pdfFile.name.replace(/[^a-zA-Z0-9.]/g, "_");
            const fileName = `${timestamp}_${safeFileName}`;
            const filePath = path.join(uploadDir, fileName);

            const bytes = await pdfFile.arrayBuffer();
            const buffer = Buffer.from(bytes);
            await writeFile(filePath, buffer);

            const pdfUrl = `/uploads/naac/certificates/${fileName}`;

            // Add to query
            query += ", file_url = ?";
            values.push(pdfUrl);

            // Delete old file
            try {
                const oldPath = path.join(process.cwd(), "public", oldFileUrl);
                await unlink(oldPath);
            } catch (err) {
                console.warn("Failed to delete old file:", err.message);
            }
        }

        query += " WHERE id = ?";
        values.push(id);

        await db.query(query, values);

        return NextResponse.json({
            success: true,
            message: "NAAC Certificate updated successfully",
        });

    } catch (error) {
        console.error("Error updating NAAC Certificate:", error);
        return NextResponse.json(
            { success: false, error: "Failed to update certificate" },
            { status: 500 }
        );
    }
}

// DELETE - Remove NAAC Certificate
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get file path before deleting record
    const [rows] = await db.query(
      "SELECT file_url FROM naac_certificates WHERE id = ?",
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
    await db.query("DELETE FROM naac_certificates WHERE id = ?", [id]);

    return NextResponse.json({
      success: true,
      message: "NAAC Certificate deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting NAAC Certificate:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete certificate" },
      { status: 500 }
    );
  }
}
