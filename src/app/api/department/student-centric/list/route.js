import pool from "@/lib/db";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const dept_id = searchParams.get("dept_id");

        if (!dept_id) {
            return Response.json({ error: "Department ID is required" }, { status: 400 });
        }

        const [rows] = await pool.execute(
            "SELECT * FROM student_centric_activities WHERE dept_id = ? ORDER BY created_at DESC",
            [dept_id]
        );

        return Response.json(rows);
    } catch (error) {
        return Response.json({ error: "Database error" }, { status: 500 });
    }
}
