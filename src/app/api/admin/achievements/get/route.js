import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const [[row]] = await pool.execute(
    `SELECT id, sub_department_id, title, achievement_date, photo
     FROM department_achievements
     WHERE id = ?`,
    [id]
  );

  if (!row) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json(row);
}
