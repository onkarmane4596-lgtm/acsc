import pool from "@/lib/db";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
  const data = await req.formData();
  const id = data.get("id");
  const year = data.get("year");
  const file = data.get("file");

  let filePath = null;

  if (file && file.size > 0) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const name = `${Date.now()}-${file.name}`;
    filePath = `/uploads/syllabus/${name}`;
    await writeFile(path.join("public", filePath), buffer);
  }

  if (filePath) {
    await pool.execute(
      "UPDATE course_syllabus SET year=?, file=? WHERE id=?",
      [year, filePath, id]
    );
  } else {
    await pool.execute(
      "UPDATE course_syllabus SET year=? WHERE id=?",
      [year, id]
    );
  }

  return Response.json({ success: true });
}
