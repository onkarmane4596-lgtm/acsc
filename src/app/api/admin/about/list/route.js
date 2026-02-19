import pool from "@/lib/db";

export async function GET() {
  const [rows] = await pool.execute(`
    SELECT 
      a.id,
      a.content,
      sd.name AS sub_department,
      d.name AS department
    FROM department_about a
    JOIN sub_departments sd ON sd.id = a.sub_department_id
    JOIN departments d ON d.id = sd.department_id
    ORDER BY a.created_at DESC
  `);

  return Response.json(rows);
}
