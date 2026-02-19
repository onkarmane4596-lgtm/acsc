import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  try {
    const data = await req.formData();

    const sub_department_id = data.get("sub_department_id"); // BA History
    const year = data.get("year");
    const title = data.get("title");
    const file = data.get("file");

    if (!sub_department_id || !year || !file) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "syllabus"
    );
    await mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = `/uploads/syllabus/${fileName}`;

    await writeFile(path.join(uploadDir, fileName), buffer);

    await pool.execute(
      `INSERT INTO course_syllabus
       (sub_department_id, year, title, file)
       VALUES (?, ?, ?, ?)`,
      [sub_department_id, year, title || "", filePath]
    );

    return Response.json({ success: true });

  } catch (err) {
    console.error("SYLLABUS ERROR:", err);
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
