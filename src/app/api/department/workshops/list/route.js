import pool from "@/lib/db";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const dept_id = searchParams.get("dept_id");

        if (!dept_id) {
            return Response.json({ error: "Department ID is required" }, { status: 400 });
        }

        const [rows] = await pool.execute(
            "SELECT * FROM workshops_conferences WHERE dept_id = ? ORDER BY event_date DESC",
            [dept_id]
        );

        return Response.json(rows);
    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
