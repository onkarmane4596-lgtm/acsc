import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const sub_department_id = searchParams.get("sub_department_id");

  let query = `
    SELECT 
      a.id,
      a.title,
      a.achievement_date,
      a.photo,
      sd.name AS sub_department,
      d.name AS department
    FROM department_achievements a
    JOIN sub_departments sd ON sd.id = a.sub_department_id
    JOIN departments d ON d.id = sd.department_id
    WHERE 1=1
  `;

  const params = [];

  if (sub_department_id) {
    query += " AND sd.id = ?";
    params.push(sub_department_id);
  }

  query += " ORDER BY a.achievement_date DESC";

  const [rows] = await pool.execute(query, params);
  return Response.json(rows);
}
