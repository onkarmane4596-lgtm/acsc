import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        const data = await req.formData();

        const id = data.get("id");
        const dept_id = data.get("dept_id");
        const activity_name = data.get("activity_name");
        const date_duration = data.get("date_duration");
        const participants_count = data.get("participants_count");
        const pdf = data.get("pdf");

        if (!id || !dept_id || !activity_name || !date_duration) {
            return Response.json(
                { error: "Required fields are missing" },
                { status: 400 }
            );
        }

        let newPdfUrl = null;
        if (pdf && pdf.name) {
            // Upload new file
            const uploadDir = path.join(process.cwd(), "public/uploads/student_centric");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdf.name.split(".").pop();
            const safeName = activity_name.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30);
            const fileName = `${dept_id}_${safeName}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);

            const buffer = Buffer.from(await pdf.arrayBuffer());
            await writeFile(filePath, buffer);
            newPdfUrl = `/uploads/student_centric/${fileName}`;

            // Delete old file if exists
            const [rows] = await pool.execute(
                "SELECT pdf_url FROM student_centric_activities WHERE id = ?",
                [id]
            );

            if (rows.length > 0 && rows[0].pdf_url) {
                try {
                    const oldFilePath = path.join(process.cwd(), "public", rows[0].pdf_url);
                    await unlink(oldFilePath);
                } catch (err) {
                    console.error("Old file deletion error:", err);
                }
            }
        }

        let query = "UPDATE student_centric_activities SET activity_name = ?, date_duration = ?, participants_count = ? WHERE id = ?";
        let params = [activity_name, date_duration, participants_count, id];

        if (newPdfUrl) {
            query = "UPDATE student_centric_activities SET activity_name = ?, date_duration = ?, participants_count = ?, pdf_url = ? WHERE id = ?";
            params = [activity_name, date_duration, participants_count, newPdfUrl, id];
        }

        await pool.execute(query, params);

        return Response.json({ success: true, message: "Updated successfully" });

    } catch (err) {
        console.error("API Error:", err);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
