import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { generateSlug } from "@/lib/slug";

export async function PUT(req) {
  try {
    const { dept_id, depart_name, dept_type, user_name, password } = await req.json();

    if (!dept_id) {
      return Response.json({ error: "Department ID is required" }, { status: 400 });
    }

    let query = "UPDATE department SET user_name = ?";
    const params = [user_name];

    if (depart_name) {
        query += ", depart_name = ?, slug = ?";
        params.push(depart_name, generateSlug(depart_name));
    }

    if (dept_type !== undefined) {
        query += ", dept_type = ?";
        params.push(dept_type);
    }

    if (password) {
      // NOTE: Storing plain text password as per User Request for readability
      query += ", password = ?";
      params.push(password);
    }

    query += " WHERE dept_id = ?";
    params.push(dept_id);

    const [result] = await pool.execute(query, params);

    if (result.affectedRows === 0) {
      return Response.json({ error: "Department not found" }, { status: 404 });
    }

    return Response.json({ success: true, message: "Department updated successfully" });
  } catch (error) {
    console.error("DEPT UPDATE ERROR:", error);
    return Response.json({ error: "Failed to update department" }, { status: 500 });
  }
}
