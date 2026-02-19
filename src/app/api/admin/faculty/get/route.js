import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ error: "ID required" }, { status: 400 });
  }

  try {
    const [[row]] = await pool.execute(
      `SELECT 
        id,
        dept_id,
        name,
        designation,
        qualification,
        email,
        phone,
        image_path,
        display_order
       FROM dept_faculty
       WHERE id = ?`,
      [id]
    );

    if (!row) {
      return Response.json({ error: "Faculty not found" }, { status: 404 });
    }

    return Response.json(row);
  } catch (error) {
    console.error("FACULTY GET ERROR:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
