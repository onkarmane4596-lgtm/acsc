import pool from "@/lib/db";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
    try {
        const data = await req.formData();

        const dept_id = data.get("dept_id");
        const activity_name = data.get("activity_name");
        const date_duration = data.get("date_duration");
        const participants_count = data.get("participants_count");
        const pdf = data.get("pdf"); // This is the file object

        if (!dept_id || !activity_name || !date_duration) {
            return Response.json(
                { error: "Required fields are missing" },
                { status: 400 }
            );
        }

        let pdfUrl = null;
        if (pdf && pdf.name) {
            const uploadDir = path.join(process.cwd(), "public/uploads/student_centric");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdf.name.split(".").pop();
            const safeName = activity_name.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30);
            const fileName = `${dept_id}_${safeName}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);

            const buffer = Buffer.from(await pdf.arrayBuffer());
            await writeFile(filePath, buffer);
            pdfUrl = `/uploads/student_centric/${fileName}`;
        }

        const [result] = await pool.execute(
            "INSERT INTO student_centric_activities (dept_id, activity_name, date_duration, participants_count, pdf_url) VALUES (?, ?, ?, ?, ?)",
            [dept_id, activity_name, date_duration, participants_count, pdfUrl]
        );

        // IQAC Alert to notify about new student centric activities
        try {
            const [[dept]] = await pool.query("SELECT depart_name FROM department WHERE dept_id = ?", [dept_id]);
            await pool.query(
                `INSERT INTO iqac_alerts (title, url, department) VALUES (?, ?, ?)`,
                [`New Student Centric Activity: ${activity_name}`, pdfUrl || "#", `Student Activities - ${dept?.depart_name || "Department"}`]
            );
        } catch (alertErr) {
            console.error("Student-centric alert failed:", alertErr);
        }

        return Response.json({ success: true, message: "Activity added successfully", id: result.insertId });

    } catch (err) {
        console.error("API Error:", err);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
