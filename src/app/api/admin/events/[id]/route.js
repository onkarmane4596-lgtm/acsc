import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, unlink, mkdir } from "fs/promises";
import path from "path";

export async function GET(req, { params }) {
  const { id } = await params;
  try {
    const [rows] = await db.query("SELECT * FROM events WHERE id = ?", [id]);
    if (rows.length === 0) return NextResponse.json({ error: "Event not found" }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("GET Single Event Error:", error);
    return NextResponse.json({ error: "Failed to fetch event" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  try {
    const [rows] = await db.query("SELECT image_path, pdf_path FROM events WHERE id = ?", [id]);
    if (rows.length > 0) {
        if (rows[0].image_path) {
            try { await unlink(path.join(process.cwd(), "public", rows[0].image_path)); } catch (e) {}
        }
        if (rows[0].pdf_path) {
            try { await unlink(path.join(process.cwd(), "public", rows[0].pdf_path)); } catch (e) {}
        }
    }

    await db.query("DELETE FROM events WHERE id = ?", [id]);
    return NextResponse.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("DELETE Event Error:", error);
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
    const { id } = await params;
    try {
      const formData = await req.formData();
      const title = formData.get("title");
      const category = formData.get("category");
      const author = formData.get("author");
      const event_date = formData.get("event_date");
      const image = formData.get("image");
      const pdf = formData.get("pdf");
  
      let imagePath = formData.get("existing_image");
      let pdfPath = formData.get("existing_pdf");
      const uploadDir = path.join(process.cwd(), "public", "uploads", "events");
      try { await mkdir(uploadDir, { recursive: true }); } catch (e) {}

      if (image && typeof image !== "string") {
        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filename = `${Date.now()}_${image.name.replace(/\s+/g, "_")}`;
        imagePath = `/uploads/events/${filename}`;
        await writeFile(path.join(uploadDir, filename), buffer);

        // Delete old image
        const [oldRows] = await db.query("SELECT image_path FROM events WHERE id = ?", [id]);
        if (oldRows.length > 0 && oldRows[0].image_path) {
            try { await unlink(path.join(process.cwd(), "public", oldRows[0].image_path)); } catch (e) {}
        }
        
        // Clear PDF if switching
        if (formData.get("existing_pdf") === "") {
            const [oldPdf] = await db.query("SELECT pdf_path FROM events WHERE id = ?", [id]);
            if (oldPdf.length > 0 && oldPdf[0].pdf_path) {
                try { await unlink(path.join(process.cwd(), "public", oldPdf[0].pdf_path)); } catch (e) {}
            }
            pdfPath = null;
        }
      }

      if (pdf && typeof pdf !== "string") {
        const bytes = await pdf.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const filename = `${Date.now()}_${pdf.name.replace(/\s+/g, "_")}`;
        pdfPath = `/uploads/events/${filename}`;
        await writeFile(path.join(uploadDir, filename), buffer);

        // Delete old pdf
        const [oldRows] = await db.query("SELECT pdf_path FROM events WHERE id = ?", [id]);
        if (oldRows.length > 0 && oldRows[0].pdf_path) {
            try { await unlink(path.join(process.cwd(), "public", oldRows[0].pdf_path)); } catch (e) {}
        }

        // Clear image if switching
        if (formData.get("existing_image") === "") {
            const [oldImg] = await db.query("SELECT image_path FROM events WHERE id = ?", [id]);
            if (oldImg.length > 0 && oldImg[0].image_path) {
                try { await unlink(path.join(process.cwd(), "public", oldImg[0].image_path)); } catch (e) {}
            }
            imagePath = null;
        }
      }
  
      await db.query(
        "UPDATE events SET title = ?, category = ?, author = ?, event_date = ?, image_path = ?, pdf_path = ? WHERE id = ?",
        [title, category, author, event_date, imagePath, pdfPath, id]
      );
  
      return NextResponse.json({ message: "Event updated successfully" });
    } catch (error) {
      console.error("PUT Event Error:", error);
      return NextResponse.json({ error: "Failed to update event" }, { status: 500 });
    }
}
