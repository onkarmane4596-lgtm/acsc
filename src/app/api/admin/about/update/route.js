import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const id = data.get("id");
    const sub_department_id = data.get("sub_department_id");
    const content = data.get("content");
    const images = data.getAll("images") || [];

    if (!id || !sub_department_id || !content) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    /* ---------- UPDATE TEXT ---------- */
    await pool.execute(
      "UPDATE department_about SET sub_department_id=?, content=? WHERE id=?",
      [sub_department_id, content, id]
    );

    /* ---------- ADD NEW SLIDER IMAGES (OPTIONAL) ---------- */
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
        const fname = `${Date.now()}-${img.name}`;
        const imgPath = `/uploads/about/${fname}`;

        await writeFile(path.join(uploadDir, fname), buffer);

        await pool.execute(
          "INSERT INTO department_about_slider (about_id, image) VALUES (?, ?)",
          [id, imgPath]
        );
      }
    }

    return Response.json({ success: true });

  } catch (err) {
    console.error("ABOUT UPDATE ERROR:", err);
    return Response.json({ error: "Update failed" }, { status: 500 });
  }
}
