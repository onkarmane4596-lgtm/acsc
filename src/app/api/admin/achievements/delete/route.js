import pool from "@/lib/db";
import fs from "fs/promises";
import path from "path";

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const [[row]] = await pool.execute(
    "SELECT photo FROM department_achievements WHERE id=?",
    [id]
  );

  if (row?.photo) {
    await fs.unlink(path.join("public", row.photo)).catch(() => {});
  }

  await pool.execute(
    "DELETE FROM department_achievements WHERE id=?",
    [id]
  );

  return Response.json({ success: true });
}
