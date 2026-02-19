import pool from "@/lib/db";

export async function GET() {
  const [rows] = await pool.execute(`
    SELECT 
      d.id AS department_id,
      d.name AS department,
      sd.id AS sub_department_id,
      sd.name AS sub_department
    FROM departments d
    LEFT JOIN sub_departments sd
      ON sd.department_id = d.id
    ORDER BY d.name, sd.name
  `);

  return Response.json(rows);
}
