import pool from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        console.log("=== UPDATE WORKSHOP API CALLED ===");
        const data = await req.formData();

        const id = data.get("id");
        const dept_id = data.get("dept_id");
        const topic = data.get("topic");
        const guest_name = data.get("guest_name");
        const event_date = data.get("event_date");
        const pdf = data.get("pdf");

        if (!id || !dept_id || !topic || !guest_name || !event_date) {
            return Response.json({ error: "All text fields are required" }, { status: 400 });
        }

        // Prepare query
        let query = "UPDATE workshops_conferences SET topic=?, guest_name=?, event_date=?";
        let params = [topic, guest_name, event_date];

        // Handle File Update
        if (pdf && pdf.name) {
            if (!pdf.name.toLowerCase().endsWith(".pdf")) {
                return Response.json({ error: "Only PDF files are allowed" }, { status: 400 });
            }

            const uploadDir = path.join(process.cwd(), "public/uploads/workshop");
            await mkdir(uploadDir, { recursive: true });

            // Get old file to delete
            const [rows] = await pool.execute("SELECT pdf_url FROM workshops_conferences WHERE id=?", [id]);
            const oldUrl = rows[0]?.pdf_url;

            if (oldUrl) {
                try {
                    await unlink(path.join(process.cwd(), "public", oldUrl));
                } catch (e) {
                    console.warn("Failed to delete old workshop file:", e.message);
                }
            }

            const ext = pdf.name.split(".").pop();
            const safeTopic = topic.replace(/[^a-zA-Z0-9]/g, "_").substring(0, 30);
            const fileName = `${dept_id}_${safeTopic}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await pdf.arrayBuffer());
            await writeFile(filePath, buffer);

            query += ", pdf_url=?";
            params.push(`/uploads/workshop/${fileName}`);
        }

        query += " WHERE id=?";
        params.push(id);

        await pool.execute(query, params);

        return Response.json({ success: true, message: "Updated successfully" });

    } catch (err) {
        console.error("API Error:", err);
        return Response.json({ error: "Server error", details: err.message }, { status: 500 });
    }
}
