import pool from "@/lib/db";

export async function PUT(req) {
    try {
        console.log("=== UPDATE PHD CANDIDATE API CALLED ===");
        const data = await req.formData();

        const id = data.get("id");
        const candidate_name = data.get("candidate_name");
        const guide_name = data.get("guide_name");
        const status = data.get("status");

        if (!id) {
            return Response.json({ error: "ID is required" }, { status: 400 });
        }

        await pool.execute(
            "UPDATE phd_candidates SET candidate_name=?, guide_name=?, status=? WHERE id=?",
            [candidate_name, guide_name, status, id]
        );

        return Response.json({ success: true, message: "Updated successfully" });

    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
