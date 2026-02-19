import pool from "@/lib/db";

export async function DELETE(req) {
  try {
    const { dept_id } = await req.json();

    if (!dept_id) {
      return Response.json({ error: "Department ID is required" }, { status: 400 });
    }

    const [result] = await pool.execute(
      "DELETE FROM department WHERE dept_id = ?",
      [dept_id]
    );

    if (result.affectedRows === 0) {
      return Response.json({ error: "Department not found" }, { status: 404 });
    }

    return Response.json({ success: true, message: "Department deleted successfully" });
  } catch (error) {
    console.error("DEPT DELETE ERROR:", error);
    return Response.json({ error: "Failed to delete department" }, { status: 500 });
  }
}
