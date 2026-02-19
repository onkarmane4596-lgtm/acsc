import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

import { unstable_cache } from "next/cache";

const getCachedEvents = unstable_cache(
  async () => {
    try {
      const [rows] = await db.query("SELECT * FROM events ORDER BY event_date DESC");
      return rows;
    } catch (error) {
      console.error("Database Error:", error);
      throw error;
    }
  },
  ["events-cache"],
  { revalidate: 60, tags: ["events"] }
);

export async function GET() {
  try {
    const rows = await getCachedEvents();
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Events Error:", error);
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const category = formData.get("category");
    const author = formData.get("author");
    const event_date = formData.get("event_date");
    const image = formData.get("image");
    const pdf = formData.get("pdf");

    let imagePath = null;
    let pdfPath = null;

    const uploadDir = path.join(process.cwd(), "public", "uploads", "events");
    try { await mkdir(uploadDir, { recursive: true }); } catch (e) { }

    if (image && typeof image !== "string") {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${image.name.replace(/\s+/g, "_")}`;
      imagePath = `/uploads/events/${filename}`;
      await writeFile(path.join(uploadDir, filename), buffer);
    }

    if (pdf && typeof pdf !== "string") {
      const bytes = await pdf.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}_${pdf.name.replace(/\s+/g, "_")}`;
      pdfPath = `/uploads/events/${filename}`;
      await writeFile(path.join(uploadDir, filename), buffer);
    }

    const [result] = await db.query(
      "INSERT INTO events (title, category, author, event_date, image_path, pdf_path) VALUES (?, ?, ?, ?, ?, ?)",
      [title, category, author, event_date, imagePath, pdfPath]
    );

    return NextResponse.json({ message: "Event added successfully", id: result.insertId });
  } catch (error) {
    console.error("POST Event Error:", error);
    return NextResponse.json({ error: "Failed to add event" }, { status: 500 });
  }
}
