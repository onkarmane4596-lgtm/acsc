import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        const data = await req.formData();

        const id = data.get("id");
        const dept_id = data.get("dept_id");
        const academic_year = data.get("academic_year");
        const activity_type = data.get("activity_type");
        const activity_name = data.get("activity_name");
        const pdf = data.get("pdf");

        if (!id || !dept_id || !academic_year || !activity_type || !activity_name) {
            return Response.json(
                { error: "Required fields are missing" },
                { status: 400 }
            );
        }

        let newPdfUrl = null;
        if (pdf && pdf.name) {
            // Upload new file
            const uploadDir = path.join(process.cwd(), "public/uploads/extension");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdf.name.split(".").pop();
            const safeName = activity_name.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30);
            const fileName = `${dept_id}_${safeName}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);

            const buffer = Buffer.from(await pdf.arrayBuffer());
            await writeFile(filePath, buffer);
            newPdfUrl = `/uploads/extension/${fileName}`;

            // Delete old file if exists
            const [rows] = await pool.execute(
                "SELECT pdf_url FROM extension_activities WHERE id = ?",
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

        let query = "UPDATE extension_activities SET academic_year = ?, activity_type = ?, activity_name = ? WHERE id = ?";
        let params = [academic_year, activity_type, activity_name, id];

        if (newPdfUrl) {
            query = "UPDATE extension_activities SET academic_year = ?, activity_type = ?, activity_name = ?, pdf_url = ? WHERE id = ?";
            params = [academic_year, activity_type, activity_name, newPdfUrl, id];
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
