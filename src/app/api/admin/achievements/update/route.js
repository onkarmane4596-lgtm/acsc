import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const id = data.get("id");
    const sub_department_id = data.get("sub_department_id");
    const title = data.get("title");
    const achievement_date = data.get("achievement_date");
    const photo = data.get("photo");

    const uploadDir = path.join(process.cwd(), "public", "uploads", "achievements");
    await mkdir(uploadDir, { recursive: true });

    let photoPath = null;

    if (photo && photo.size > 0) {
      const buffer = Buffer.from(await photo.arrayBuffer());
      const fileName = `${Date.now()}-${photo.name}`;
      photoPath = `/uploads/achievements/${fileName}`;
      await writeFile(path.join(uploadDir, fileName), buffer);
    }

    let query = `
      UPDATE department_achievements
      SET sub_department_id=?, title=?, achievement_date=?
    `;
    const params = [sub_department_id, title, achievement_date];

    if (photoPath) {
      query += `, photo=?`;
      params.push(photoPath);
    }

    query += ` WHERE id=?`;
    params.push(id);

    await pool.execute(query, params);

    return Response.json({ success: true });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Update failed" }, { status: 500 });
  }
}
