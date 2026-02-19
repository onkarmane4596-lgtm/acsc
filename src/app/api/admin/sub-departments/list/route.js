import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        sd.id,
        sd.name,
        sd.department_id,
        d.depart_name AS department_name
      FROM sub_departments sd
      JOIN department d ON d.dept_id = sd.department_id
      ORDER BY d.depart_name, sd.name
    `);

    return Response.json(rows);
  } catch (error) {
    console.error("SUBDEPT LIST ERROR:", error);
    return Response.json([], { status: 200 });
  }
}
