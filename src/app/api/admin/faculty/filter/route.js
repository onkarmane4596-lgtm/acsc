import pool from "@/lib/db";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const department_id = searchParams.get("department_id");

    let query = `
      SELECT 
        f.id,
        f.name,
        f.designation,
        f.qualification,
        f.email,
        f.phone,
        f.image_path,
        f.display_order,
        f.created_at,
        d.depart_name AS department
      FROM dept_faculty f
      JOIN department d ON d.dept_id = f.dept_id
      WHERE 1=1
    `;

    const params = [];

    if (department_id) {
      query += " AND d.dept_id = ?";
      params.push(department_id);
    }

    query += " ORDER BY f.display_order ASC, f.created_at DESC";

    const [rows] = await pool.execute(query, params);
    return Response.json(rows);
  } catch (error) {
    console.error("FACULTY FILTER ERROR:", error);
    return Response.json([], { status: 500 });
  }
}
