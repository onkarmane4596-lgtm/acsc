import pool from "@/lib/db";

export async function GET() {
  const [rows] = await pool.execute(`
    SELECT
      s.id,
      s.year,
      s.file,
      sd.name AS sub_department,
      CASE
        WHEN sd.id IS NULL THEN 'Commerce'
        ELSE d.name
      END AS department
    FROM course_syllabus s
    LEFT JOIN sub_departments sd ON sd.id = s.sub_department_id
    LEFT JOIN departments d ON d.id = sd.department_id
    ORDER BY s.created_at DESC
  `);

  return Response.json(rows);
}
