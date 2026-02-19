
import pool from "@/lib/db";
import { generateSlug } from "@/lib/slug";

export async function POST(req) {
  try {
    const { department_id, name } = await req.json();

    if (!department_id || !name) {
      return Response.json({ error: "Department and name are required" }, { status: 400 });
    }

    const slug = generateSlug(name);

    const [result] = await pool.execute(
      "INSERT INTO sub_departments (department_id, name, slug) VALUES (?, ?, ?)",
      [department_id, name, slug]
    );

    return Response.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error("SUBDEPT POST ERROR:", error);
    return Response.json({ error: "Failed to create sub-department" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { id, department_id, name } = await req.json();

    if (!id || !department_id || !name) {
      return Response.json({ error: "ID, Department, and name are required" }, { status: 400 });
    }

    const slug = generateSlug(name);

    const [result] = await pool.execute(
      "UPDATE sub_departments SET department_id = ?, name = ?, slug = ? WHERE id = ?",
      [department_id, name, slug, id]
    );

    if (result.affectedRows === 0) {
      return Response.json({ error: "Sub-department not found" }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("SUBDEPT PUT ERROR:", error);
    return Response.json({ error: "Failed to update sub-department" }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return Response.json({ error: "ID is required" }, { status: 400 });
    }

    await pool.execute("DELETE FROM sub_departments WHERE id = ?", [id]);

    return Response.json({ success: true });
  } catch (error) {
    console.error("SUBDEPT DELETE ERROR:", error);
    return Response.json({ error: "Failed to delete sub-department" }, { status: 500 });
  }
}
