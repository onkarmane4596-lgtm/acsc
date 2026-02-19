import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const sub_department_id = data.get("sub_department_id");
    const title = data.get("title");
    const achievement_date = data.get("achievement_date");
    const photo = data.get("photo");

    if (!sub_department_id || !title) {
      return Response.json({ error: "Required fields missing" }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", "achievements");
    await mkdir(uploadDir, { recursive: true });

    let photoPath = "";

    if (photo && photo.size > 0) {
      const buffer = Buffer.from(await photo.arrayBuffer());
      const fileName = `${Date.now()}-${photo.name}`;
      photoPath = `/uploads/achievements/${fileName}`;
      await writeFile(path.join(uploadDir, fileName), buffer);
    }

    await pool.execute(
      `INSERT INTO department_achievements
       (sub_department_id, title, achievement_date, photo)
       VALUES (?, ?, ?, ?)`,
      [sub_department_id, title, achievement_date, photoPath]
    );

    return Response.json({ success: true });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
