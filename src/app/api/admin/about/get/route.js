import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const [[about]] = await pool.execute(
    `SELECT id, sub_department_id, content
     FROM department_about
     WHERE id = ?`,
    [id]
  );

  if (!about) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const [images] = await pool.execute(
    "SELECT id, image FROM department_about_slider WHERE about_id=?",
    [id]
  );

  return Response.json({
    ...about,
    images,
  });
}
