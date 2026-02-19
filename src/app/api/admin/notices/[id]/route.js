import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    
    // Safety check just in case, though params usually come via route
    if (!id) return NextResponse.json({ error: "ID missing" }, { status: 400 });

    const [rows] = await db.query("SELECT * FROM notices WHERE id = ?", [id]);
    
    if (rows.length === 0) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Notice Error:", error);
    return NextResponse.json({ error: "Failed to fetch notice" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const formData = await req.formData();
    
    const title = formData.get("title");
    const category = formData.get("category");
    const author = formData.get("author");
    const notice_date = formData.get("notice_date");
    const image = formData.get("image");
    const pdf = formData.get("pdf");
    const removeImage = formData.get("removeImage") === "true";
    const removePdf = formData.get("removePdf") === "true";

    // First get existing notice to handle file cleanup
    const [rows] = await db.query("SELECT * FROM notices WHERE id = ?", [id]);
    if (rows.length === 0) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }
    const currentNotice = rows[0];

    let imagePath = currentNotice.image_path;
    let pdfPath = currentNotice.pdf_path;
    
    const uploadDir = path.join(process.cwd(), "public", "uploads", "notices");
    try { await mkdir(uploadDir, { recursive: true }); } catch (e) {}

    // Handle Image Update
    if (image && typeof image !== "string") {
      // New image uploaded
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${image.name.replace(/\s+/g, "_")}`;
      const newPath = `/uploads/notices/${filename}`;
      await writeFile(path.join(uploadDir, filename), buffer);
      
      // Delete old image if exists
      if (imagePath) {
        try {
            // Need to map public URL back to file path
            const oldFilename = path.basename(imagePath);
            await unlink(path.join(uploadDir, oldFilename));
        } catch (e) {}
      }
      imagePath = newPath;
      // If we upload an image, we might want to ensure pdf is cleared (based on user request "change img to pdf")
      // But user said "change img to pdf", implying swap. Let's strictly follow form data.
      // If the UI sends removePdf=true, we remove pdfPath.
    }

    // Handle PDF Update
    if (pdf && typeof pdf !== "string") {
        const bytes = await pdf.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filename = `${Date.now()}_${pdf.name.replace(/\s+/g, "_")}`;
        const newPath = `/uploads/notices/${filename}`;
        await writeFile(path.join(uploadDir, filename), buffer);

        if (pdfPath) {
            try {
                const oldFilename = path.basename(pdfPath);
                await unlink(path.join(uploadDir, oldFilename));
            } catch (e) {}
        }
        pdfPath = newPath;
    }

    // Handle Removals (if switching types)
    if (removeImage && imagePath) {
        try {
            const oldFilename = path.basename(imagePath);
            // Verify it exists before unlink? unlink fails if not found, catch ignores it.
            await unlink(path.join(uploadDir, oldFilename));
        } catch (e) {}
        imagePath = null;
    }
    if (removePdf && pdfPath) {
        try {
            const oldFilename = path.basename(pdfPath);
            await unlink(path.join(uploadDir, oldFilename));
        } catch(e) {}
        pdfPath = null;
    }

    // Auto update updated_at is handled by DB schema usually, but let's be explicit if needed?
    // DB definition has: ON UPDATE CURRENT_TIMESTAMP, so it should handle it.

    await db.query(
      "UPDATE notices SET title = ?, category = ?, author = ?, notice_date = ?, image_path = ?, pdf_path = ? WHERE id = ?",
      [title, category, author, notice_date, imagePath, pdfPath, id]
    );

    return NextResponse.json({ message: "Notice updated successfully" });
  } catch (error) {
    console.error("PUT Notice Error:", error);
    return NextResponse.json({ error: "Failed to update notice" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
    try {
      const { id } = await params;
      
      // Get paths to delete files
      const [rows] = await db.query("SELECT image_path, pdf_path FROM notices WHERE id = ?", [id]);
      if (rows.length > 0) {
          const { image_path, pdf_path } = rows[0];
          const uploadDir = path.join(process.cwd(), "public", "uploads", "notices");

          if (image_path) {
              try { await unlink(path.join(uploadDir, path.basename(image_path))); } catch (e) {}
          }
          if (pdf_path) {
              try { await unlink(path.join(uploadDir, path.basename(pdf_path))); } catch (e) {}
          }
      }

      await db.query("DELETE FROM notices WHERE id = ?", [id]);
      return NextResponse.json({ message: "Notice deleted successfully" });
    } catch (error) {
      console.error("DELETE Notice Error:", error);
      return NextResponse.json({ error: "Failed to delete notice" }, { status: 500 });
    }
}
