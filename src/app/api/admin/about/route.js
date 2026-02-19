import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const sub_department_id = data.get("sub_department_id");
    const content = data.get("content");
    const images = data.getAll("images") || [];

    if (!sub_department_id || !content) {
      return Response.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    /* ---------- INSERT ABOUT ---------- */
    const [result] = await pool.execute(
      "INSERT INTO department_about (sub_department_id, content) VALUES (?, ?)",
      [sub_department_id, content]
    );

    const aboutId = result.insertId;

    /* ---------- SLIDER IMAGES ---------- */
    if (images.length > 0) {
      const uploadDir = path.join(
        process.cwd(),
        "public",
        "uploads",
        "about"
      );

      await mkdir(uploadDir, { recursive: true });

      for (const img of images) {
        if (!img || img.size === 0) continue;

        const buffer = Buffer.from(await img.arrayBuffer());
        const fileName = `${Date.now()}-${img.name}`;
        const imgPath = `/uploads/about/${fileName}`;

        await writeFile(path.join(uploadDir, fileName), buffer);

        await pool.execute(
          "INSERT INTO department_about_slider (about_id, image) VALUES (?, ?)",
          [aboutId, imgPath]
        );
      }
    }

    return Response.json({ success: true });

  } catch (err) {
    console.error("ABOUT API ERROR:", err); // 👈 THIS IS IMPORTANT
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
