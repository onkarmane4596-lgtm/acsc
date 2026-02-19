import pool from "@/lib/db";
import slugify from "slugify";

export async function POST(req) {
  try {
    const { department_id, name } = await req.json();

    if (!department_id || !name) {
      return Response.json({ error: "Missing fields" }, { status: 400 });
    }

    const slug = slugify(name, { lower: true });

    await pool.execute(
      "INSERT INTO sub_departments (department_id, name, slug) VALUES (?, ?, ?)",
      [department_id, name, slug]
    );

    // mark parent department
    await pool.execute(
      "UPDATE departments SET has_sub_departments = 1 WHERE id = ?",
      [department_id]
    );

    return Response.json({ success: true });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
