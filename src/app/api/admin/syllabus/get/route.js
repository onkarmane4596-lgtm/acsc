import pool from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  const [[row]] = await pool.execute(
    "SELECT id, year, file FROM course_syllabus WHERE id=?",
    [id]
  );

  return Response.json(row);
}
