import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const id = data.get("id");
    const dept_id = data.get("dept_id");
    const name = data.get("name");
    const designation = data.get("designation") || "";
    const qualification = data.get("qualification") || "";
    const email = data.get("email") || "";
    const phone = data.get("phone") || "";
    const display_order = data.get("display_order") || 0;
    const image = data.get("image");

    if (!id || !dept_id || !name) {
      return Response.json(
        { error: "Required fields missing (ID, Department & Name)" },
        { status: 400 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", "faculty");
    await mkdir(uploadDir, { recursive: true });

    let imagePath = null;

    if (image && typeof image !== 'string' && image.size > 0) {
      // Get old image to delete later if needed
      const [[oldData]] = await pool.execute("SELECT image_path FROM dept_faculty WHERE id = ?", [id]);
      
      const buffer = Buffer.from(await image.arrayBuffer());
      const fname = `${Date.now()}_${image.name.replace(/\s+/g, '_')}`;
      imagePath = `/uploads/faculty/${fname}`;
      await writeFile(path.join(uploadDir, fname), buffer);

      // Cleanup old image
      if (oldData && oldData.image_path) {
        const oldFullPath = path.join(process.cwd(), "public", oldData.image_path);
        await unlink(oldFullPath).catch(() => {});
      }
    }

    let query = `
      UPDATE dept_faculty
      SET dept_id = ?, name = ?, designation = ?, qualification = ?, email = ?, phone = ?, display_order = ?
    `;
    const params = [
      dept_id,
      name,
      designation,
      qualification,
      email,
      phone,
      display_order,
    ];

    if (imagePath) {
      query += `, image_path = ?`;
      params.push(imagePath);
    }

    query += ` WHERE id = ?`;
    params.push(id);

    await pool.execute(query, params);

    return Response.json({ success: true, message: "Faculty updated successfully" });
  } catch (err) {
    console.error("FACULTY UPDATE ERROR:", err);
    return Response.json({ error: "Update failed" }, { status: 500 });
  }
}
