import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute(
      "SELECT dept_id, depart_name, dept_type, user_name, password, created_date, slug FROM department ORDER BY depart_name"
    );
    return Response.json(rows);
  } catch (e) {
    console.error("DEPT MANAGE ERROR:", e);
    return Response.json({ error: "Failed to load departments" }, { status: 500 });
  }
}
