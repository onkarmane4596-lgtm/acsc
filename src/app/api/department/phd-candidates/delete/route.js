import pool from "@/lib/db";

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return Response.json({ error: "ID is required" }, { status: 400 });
        }

        // Delete from DB
        await pool.execute("DELETE FROM phd_candidates WHERE id = ?", [id]);

        return Response.json({ success: true, message: "Deleted successfully" });
    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
