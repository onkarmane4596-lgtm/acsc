import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
    try {
        console.log("=== ADD WORKSHOP API CALLED ===");
        const data = await req.formData();

        const dept_id = data.get("dept_id");
        const topic = data.get("topic");
        const guest_name = data.get("guest_name");
        const event_date = data.get("event_date");
        const participant_count = data.get("participant_count") || 0;
        const pdf = data.get("pdf");

        if (!dept_id || !topic || !guest_name || !event_date) {
            return Response.json(
                { error: "All required fields must be filled" },
                { status: 400 }
            );
        }

        let pdfUrl = null;
        if (pdf && pdf.name) {
            const uploadDir = path.join(process.cwd(), "public/uploads/workshop");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdf.name.split(".").pop();
            // Sanitize topic for filename
            const safeTopic = topic.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30);
            const fileName = `${dept_id}_${safeTopic}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await pdf.arrayBuffer());
            await writeFile(filePath, buffer);
            pdfUrl = `/uploads/workshop/${fileName}`;
        }

        const [result] = await pool.execute(
            "INSERT INTO workshops_conferences (dept_id, topic, guest_name, event_date, participant_count, pdf_url) VALUES (?, ?, ?, ?, ?, ?)",
            [dept_id, topic, guest_name, event_date, participant_count, pdfUrl]
        );

        // IQAC Alert to notify about new workshops/conferences
        try {
            const [[dept]] = await pool.query("SELECT depart_name FROM department WHERE dept_id = ?", [dept_id]);
            await pool.query(
                `INSERT INTO iqac_alerts (title, url, department) VALUES (?, ?, ?)`,
                [`New Workshop/Conference: ${topic}`, pdfUrl || "#", `Workshops - ${dept?.depart_name || "Department"}`]
            );
        } catch (alertErr) {
            console.error("Workshop alert failed:", alertErr);
        }

        return Response.json({ success: true, message: "Added successfully", id: result.insertId });

    } catch (err) {
        console.error("API Error:", err);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
