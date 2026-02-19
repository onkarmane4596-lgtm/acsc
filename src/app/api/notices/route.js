import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { writeFile } from "fs/promises";
import path from "path";
import { mkdir } from "fs/promises";
import { unstable_cache } from "next/cache";

// export const dynamic = 'force-dynamic'; // Removed to allow caching

const getCachedNotices = unstable_cache(
  async (type) => {
    let table = "notices";
    let dateColumn = "notice_date";

    if (type === "Announcement") {
      table = "announcements";
      dateColumn = "announcement_date";
    } else if (type === "Upcoming Event") {
      table = "events";
      dateColumn = "event_date";
    }

    let query = "";
    if (table === "events") {
      query = `
        SELECT 
          id, 
          title, 
          category, 
          image_path, 
          pdf_path, 
          author, 
          event_date as notice_date, 
          created_at 
        FROM ${table} 
        ORDER BY event_date DESC, created_at DESC
      `;
    } else {
      query = `
        SELECT 
          id, 
          title, 
          category, 
          image_path, 
          pdf_path, 
          author, 
          notice_date, 
          created_at 
        FROM ${table} 
        ORDER BY notice_date DESC, created_at DESC
      `;
    }

    const [rows] = await pool.execute(query);
    return rows;
  },
  ["notices-cache"],
  { revalidate: 60, tags: ["notices"] }
);

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");

    const rows = await getCachedNotices(type);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("GET Notices Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error: " + error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const type = formData.get("type");
    const category = formData.get("category");
    const title = formData.get("title");
    const date = formData.get("date");
    const file = formData.get("file");

    if (!type || !title || !date || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${Date.now()}-${file.name.replaceAll(" ", "_")}`;

    // Determine folder and table based on type
    let folder = "notices";
    let table = "notices";
    let dateColumn = "notice_date";

    if (type === "Announcement") {
      folder = "announcements";
      table = "announcements";
      dateColumn = "announcement_date";
    } else if (type === "Upcoming Event") {
      folder = "upcoming-events";
      table = "events";
      dateColumn = "event_date";
    }

    const relativePath = `/uploads/${folder}/${filename}`;
    const fullPath = path.join(process.cwd(), "public", "uploads", folder, filename);

    // Create directory if it doesn't exist
    await mkdir(path.dirname(fullPath), { recursive: true });

    // Write file
    await writeFile(fullPath, buffer);

    // Save to correct table using verified column names
    if (table === "notices" || table === "announcements" || table === "events") {
      await pool.execute(
        `INSERT INTO ${table} (category, title, ${dateColumn}, pdf_path) VALUES (?, ?, ?, ?)`,
        [category || "General", title, date, relativePath]
      );
    } else {
      await pool.execute(
        `INSERT INTO ${table} (title, ${dateColumn}, file_path) VALUES (?, ?, ?)`,
        [title, date, relativePath]
      );
    }

    return NextResponse.json({ success: true, path: relativePath });

  } catch (error) {
    console.error("POST Notice Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { id, type } = await req.json();
    if (!id || !type) return NextResponse.json({ error: "ID and Type are required" }, { status: 400 });

    let table = "notices";
    if (type === "Announcement") table = "announcements";
    if (type === "Upcoming Event") table = "events";

    await pool.execute(`DELETE FROM ${table} WHERE id = ?`, [id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE Notice Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
