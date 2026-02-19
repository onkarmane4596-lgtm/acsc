import pool from "@/lib/db";
import fs from "fs/promises";
import path from "path";

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const [[row]] = await pool.execute(
    "SELECT file FROM course_syllabus WHERE id=?",
    [id]
  );

  if (row?.file) {
    await fs.unlink(path.join("public", row.file)).catch(() => {});
  }

  await pool.execute("DELETE FROM course_syllabus WHERE id=?", [id]);

  return Response.json({ success: true });
}
