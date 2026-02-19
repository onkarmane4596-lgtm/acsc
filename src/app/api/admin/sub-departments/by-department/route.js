import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const department_id = searchParams.get("department_id");

  const [rows] = await pool.execute(
    "SELECT id, name FROM sub_departments WHERE department_id=? ORDER BY name",
    [department_id]
  );

  return Response.json(rows);
}
