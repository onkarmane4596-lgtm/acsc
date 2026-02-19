import pool from "@/lib/db";
import fs from "fs/promises";
import path from "path";

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  /* get images */
  const [images] = await pool.execute(
    "SELECT image FROM department_about_slider WHERE about_id=?",
    [id]
  );

  for (const img of images) {
    if (img.image) {
      await fs
        .unlink(path.join("public", img.image))
        .catch(() => {});
    }
  }

  /* delete about (slider auto deletes via FK) */
  await pool.execute(
    "DELETE FROM department_about WHERE id=?",
    [id]
  );

  return Response.json({ success: true });
}
