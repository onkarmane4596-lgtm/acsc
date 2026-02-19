import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute(`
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
        sd.name AS sub_department,
        d.name AS department
      FROM dept_faculty f
      JOIN sub_departments sd ON sd.id = f.dept_id
      JOIN departments d ON d.id = sd.department_id
      ORDER BY f.display_order ASC, f.created_at DESC
    `);

    return Response.json(rows);
  } catch (error) {
    console.error("FACULTY LIST ERROR:", error);
    return Response.json([], { status: 500 });
  }
}
