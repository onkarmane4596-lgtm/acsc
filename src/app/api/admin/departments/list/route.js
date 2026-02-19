import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute(
      "SELECT dept_id AS id, depart_name AS name FROM department ORDER BY depart_name"
    );
    return Response.json(rows);
  } catch (e) {
    console.error("DEPT LIST ERROR:", e);
    return Response.json([], { status: 200 });
  }
}
