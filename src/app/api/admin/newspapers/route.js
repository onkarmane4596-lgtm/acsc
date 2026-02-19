import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

import { unstable_cache } from "next/cache";

const getCachedNewspapers = unstable_cache(
  async () => {
    try {
      const [rows] = await db.query("SELECT * FROM newspapers ORDER BY news_date DESC, created_at DESC");
      return rows;
    } catch (error) {
      console.error("Database Error:", error);
      throw error;
    }
  },
  ["newspapers-cache"],
  { revalidate: 60, tags: ["newspapers"] }
);

export async function GET() {
  try {
    const rows = await getCachedNewspapers();
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Newspapers Error:", error);
    return NextResponse.json({ error: "Failed to fetch newspapers" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const title = formData.get("title");
    const news_date = formData.get("news_date");
    const author = formData.get("author") || "Admin";
    const file = formData.get("file");

    if (!title || !news_date || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Determine file type
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const isPDF = fileExtension === 'pdf';
    const folderName = isPDF ? 'pdf' : 'img';
    const file_type = isPDF ? 'pdf' : 'image';

    // Save file
    const uploadDir = path.join(process.cwd(), "public/uploads/newspaper", folderName);
    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    const filename = `${Date.now()}_${file.name}`;
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    const file_path = `/uploads/newspaper/${folderName}/${filename}`;

    // Insert into DB
    const [result] = await db.query(
      "INSERT INTO newspapers (title, news_date, file_path, file_type, author) VALUES (?, ?, ?, ?, ?)",
      [title, news_date, file_path, file_type, author]
    );

    return NextResponse.json({ id: result.insertId, message: "Newspaper added successfully" });
  } catch (error) {
    console.error("POST Newspaper Error:", error);
    return NextResponse.json({ error: "Failed to add newspaper" }, { status: 500 });
  }
}
