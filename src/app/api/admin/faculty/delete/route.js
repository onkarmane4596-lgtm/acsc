import pool from "@/lib/db";
import fs from "fs/promises";
import path from "path";

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return Response.json({ error: "ID required" }, { status: 400 });
  }

  try {
    const [[faculty]] = await pool.execute(
      "SELECT image_path FROM dept_faculty WHERE id=?",
      [id]
    );

    if (!faculty) {
      return Response.json({ error: "Faculty not found" }, { status: 404 });
    }

    // delete file
    if (faculty.image_path) {
      const fullPath = path.join(process.cwd(), "public", faculty.image_path);
      await fs.unlink(fullPath).catch((err) => console.warn("File cleanup failed:", err));
    }

    // delete db row
    await pool.execute("DELETE FROM dept_faculty WHERE id=?", [id]);

    return Response.json({ success: true, message: "Faculty deleted successfully" });
  } catch (error) {
    console.error("FACULTY DELETE ERROR:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
