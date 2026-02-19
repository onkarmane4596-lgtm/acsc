import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const department = searchParams.get("department"); // Arts / Commerce

  const [rows] = await pool.execute(
    `
    SELECT 
      s.id,
      s.year,
      s.file,
      sd.name AS sub_department,
      d.name AS department
    FROM course_syllabus s
    LEFT JOIN sub_departments sd ON sd.id = s.sub_department_id
    JOIN departments d ON d.id = sd.department_id OR d.id = s.sub_department_id
    WHERE d.name = ?
    ORDER BY s.year
    `,
    [department]
  );

  return Response.json(rows);
}
