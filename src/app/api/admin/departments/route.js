import pool from "@/lib/db";
import { generateSlug } from "@/lib/slug";

export async function POST(req) {
  try {
    const body = await req.json();

    if (!body.name) {
      return Response.json(
        { error: "Department name required" },
        { status: 400 }
      );
    }

    let slug = generateSlug(body.name);

    // 🔥 check if exists
    const [existing] = await pool.execute(
      "SELECT dept_id FROM department WHERE depart_name = ?",
      [body.name]
    );

    if (existing.length > 0) {
        return Response.json({ error: "Department already exists" }, { status: 400 });
    }

    // 🔥 Insert into MySQL
    const [result] = await pool.execute(
      "INSERT INTO department (depart_name, dept_type, slug, user_name, password) VALUES (?, ?, ?, ?, ?)",
      [body.name, body.type || "", slug, "", ""]
    );

    return Response.json({
      success: true,
      department: {
        id: result.insertId,
        name: body.name,
        slug
      },
    });
  } catch (error) {
    console.error("DEPT POST ERROR:", error);
    return Response.json({ error: "Failed to create department" }, { status: 500 });
  }
}
