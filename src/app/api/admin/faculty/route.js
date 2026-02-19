import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const dept_id = data.get("dept_id");
    const name = data.get("name");
    const designation = data.get("designation") || "";
    const qualification = data.get("qualification") || "";
    const email = data.get("email") || "";
    const phone = data.get("phone") || "";
    const display_order = data.get("display_order") || 0;
    const image = data.get("image");

    if (!dept_id || !name) {
      return Response.json(
        { error: "Required fields missing (Department & Name)" },
        { status: 400 }
      );
    }

    /* ---------- ENSURE UPLOAD DIRECTORY ---------- */
    const uploadDir = path.join(process.cwd(), "public", "uploads", "faculty");
    await mkdir(uploadDir, { recursive: true });

    let imagePath = "";

    /* ---------- SAVE IMAGE ---------- */
    if (image && typeof image !== 'string' && image.size > 0) {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${Date.now()}_${image.name.replace(/\s+/g, '_')}`;

      imagePath = `/uploads/faculty/${fileName}`;
      await writeFile(path.join(uploadDir, fileName), buffer);
    }

    /* ---------- DB INSERT ---------- */
    await pool.execute(
      `INSERT INTO dept_faculty 
       (dept_id, name, designation, qualification, email, phone, image_path, display_order) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        dept_id,
        name,
        designation,
        qualification,
        email,
        phone,
        imagePath,
        display_order
      ]
    );

    return Response.json({ success: true, message: "Faculty added successfully" });

  } catch (err) {
    console.error("FACULTY POST ERROR:", err);
    return Response.json(
      { error: "Failed to add faculty" },
      { status: 500 }
    );
  }
}
