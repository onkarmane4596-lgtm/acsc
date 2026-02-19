import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        console.log("=== UPDATE DIPLOMA COURSE API CALLED ===");
        const data = await req.formData();

        const id = data.get("id");
        const program_type = data.get("program_type");
        const year = data.get("year");
        const semester = data.get("semester");
        const course_name = data.get("course_name");
        const file = data.get("file");

        console.log("Received data:", { id, program_type, year, semester, course_name, hasFile: !!file });

        if (!id || !program_type || !year || !semester || !course_name) {
            console.error("Validation failed: Missing required fields");
            return Response.json(
                { error: "ID, program type, year, semester, and course name are required" },
                { status: 400 }
            );
        }

        const [rows] = await pool.execute(
            "SELECT * FROM diploma_course WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json(
                { error: "Diploma course not found" },
                { status: 404 }
            );
        }

        const currentRecord = rows[0];
        let fileDbPath = currentRecord.file_url;

        /* ---------- HANDLE FILE REPLACEMENT (if provided) ---------- */
        if (file) {
            console.log("New file provided, replacing old file...");

            if (!file.name.toLowerCase().endsWith(".pdf")) {
                return Response.json(
                    { error: "Only PDF files are allowed" },
                    { status: 400 }
                );
            }

            try {
                const oldFilePath = path.join(process.cwd(), "public", currentRecord.file_url);
                await unlink(oldFilePath);
                console.log("Old file deleted:", oldFilePath);
            } catch (fileErr) {
                console.error("Error deleting old file:", fileErr);
            }

            const uploadDir = path.join(process.cwd(), "public/uploads/diplomaSyllabus");
            await mkdir(uploadDir, { recursive: true });

            const fileExt = file.name.split(".").pop();
            const sanitizedCourseName = course_name.replace(/[^a-zA-Z0-9]/g, '');
            const fileName = `${currentRecord.dept_id}_${program_type}_${year}_${semester}_${sanitizedCourseName}_${Date.now()}.${fileExt}`;
            const filePath = path.join(uploadDir, fileName);
            const fileBuffer = Buffer.from(await file.arrayBuffer());
            await writeFile(filePath, fileBuffer);

            fileDbPath = `/uploads/diplomaSyllabus/${fileName}`;
            console.log("New file uploaded:", fileDbPath);
        }

        /* ---------- UPDATE DATABASE ---------- */
        console.log("Updating database...");
        await pool.execute(
            "UPDATE diploma_course SET program_type = ?, year = ?, semester = ?, course_name = ?, file_url = ? WHERE id = ?",
            [program_type, year, semester, course_name, fileDbPath, id]
        );

        console.log("Database updated successfully");

        return Response.json({
            success: true,
            message: "Diploma course updated successfully",
        });

    } catch (err) {
        console.error("=== UPDATE DIPLOMA COURSE API ERROR ===");
        console.error("Error name:", err.name);
        console.error("Error message:", err.message);
        console.error("Error stack:", err.stack);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
