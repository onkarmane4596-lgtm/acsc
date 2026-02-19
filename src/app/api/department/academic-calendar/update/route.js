import pool from "@/lib/db";
import { unlink, writeFile, mkdir } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        console.log("=== UPDATE ACADEMIC CALENDAR API CALLED ===");
        const data = await req.formData();

        const id = data.get("id");
        const dept_id = data.get("dept_id");
        const year = data.get("year");
        const calendarFile = data.get("calendar_file");
        const timetableFile = data.get("timetable_file");

        if (!id || !dept_id || !year) {
            return Response.json({ error: "ID, Dept ID and Year are required" }, { status: 400 });
        }

        // Check if year already exists for this dept (excluding current id)
        const [existing] = await pool.execute(
            "SELECT id FROM academic_calendar WHERE dept_id = ? AND year = ? AND id != ?",
            [dept_id, year, id]
        );

        if (existing.length > 0) {
            return Response.json({ error: "This academic year already exists" }, { status: 409 });
        }

        const uploadDir = path.join(process.cwd(), "public/uploads/timetable");
        await mkdir(uploadDir, { recursive: true });

        // Get current file paths to delete if replaced
        const [currentRow] = await pool.execute(
            "SELECT academic_calendar_url, time_table_url FROM academic_calendar WHERE id = ?",
            [id]
        );

        const currentData = currentRow[0];

        // Prepare update query
        let query = "UPDATE academic_calendar SET year=?";
        let params = [year];

        // Handle Calendar File Update
        if (calendarFile && calendarFile.name) {
            if (!calendarFile.name.toLowerCase().endsWith(".pdf")) {
                return Response.json({ error: "Only PDF files are allowed for Academic Calendar" }, { status: 400 });
            }

            // Delete old file
            if (currentData.academic_calendar_url) {
                try {
                    await unlink(path.join(process.cwd(), "public", currentData.academic_calendar_url));
                } catch (e) {
                    console.warn("Old calendar delete failed:", e.message);
                }
            }

            const ext = calendarFile.name.split(".").pop();
            const fileName = `${dept_id}_${year}_Calendar_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await calendarFile.arrayBuffer());
            await writeFile(filePath, buffer);

            query += ", academic_calendar_url=?";
            params.push(`/uploads/timetable/${fileName}`);
        }

        // Handle Time Table File Update
        if (timetableFile && timetableFile.name) {
            if (!timetableFile.name.toLowerCase().endsWith(".pdf")) {
                return Response.json({ error: "Only PDF files are allowed for Time Table" }, { status: 400 });
            }

            // Delete old file
            if (currentData.time_table_url) {
                try {
                    await unlink(path.join(process.cwd(), "public", currentData.time_table_url));
                } catch (e) {
                    console.warn("Old timetable delete failed:", e.message);
                }
            }

            const ext = timetableFile.name.split(".").pop();
            const fileName = `${dept_id}_${year}_TimeTable_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await timetableFile.arrayBuffer());
            await writeFile(filePath, buffer);

            query += ", time_table_url=?";
            params.push(`/uploads/timetable/${fileName}`);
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
