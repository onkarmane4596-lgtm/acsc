
import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute(
      "SELECT DISTINCT dept_type FROM department WHERE dept_type IS NOT NULL AND dept_type != '' ORDER BY dept_type"
    );
    return Response.json(rows.map(row => row.dept_type));
  } catch (e) {
    console.error("FETCH DEPT TYPES ERROR:", e);
    return Response.json([]);
  }
}
