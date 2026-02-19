import { NextResponse } from "next/server";
import db from "@/lib/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

import { unstable_cache } from "next/cache";

const getCachedSliders = unstable_cache(
  async () => {
    try {
      const [rows] = await db.query("SELECT * FROM home_slider ORDER BY created_at DESC");
      return rows;
    } catch (error) {
      console.error("Database Error:", error);
      throw error;
    }
  },
  ["home-slider-cache"],
  { revalidate: 60, tags: ["home-slider"] }
);

export async function GET() {
  try {
    const rows = await getCachedSliders();
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET Home Slider Error:", error);
    return NextResponse.json({ error: "Failed to fetch home sliders" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const title = formData.get("title") || "";
    const image = formData.get("image");
    const author = formData.get("author") || "Admin";

    if (!image) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    // Save image to "public/uploads/home page sider/img"
    const uploadDir = path.join(process.cwd(), "public", "uploads", "home page sider", "img");
    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await image.arrayBuffer());
    const filename = `${Date.now()}_${image.name.replace(/\s+/g, '_')}`;
    const filepath = path.join(uploadDir, filename);
    await writeFile(filepath, buffer);

    // Store URL in DB
    const image_path = `/uploads/home page sider/img/${filename}`;

    // Insert into DB
    const [result] = await db.query(
      "INSERT INTO home_slider (title, image_path, author) VALUES (?, ?, ?)",
      [title, image_path, author]
    );

    return NextResponse.json({ id: result.insertId, message: "Home slider image added successfully" });
  } catch (error) {
    console.error("POST Home Slider Error:", error);
    return NextResponse.json({ error: "Failed to add home slider" }, { status: 500 });
  }
}
