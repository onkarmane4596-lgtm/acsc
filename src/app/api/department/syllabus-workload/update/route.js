import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";

export async function PUT(req) {
    try {
        console.log("=== UPDATE SYLLABUS-WORKLOAD API CALLED ===");
        const data = await req.formData();

        const id = data.get("id");
        const program_type = data.get("program_type");
        const year = data.get("year");
        const file = data.get("file"); // Optional - only if replacing file

        console.log("Received data:", { id, program_type, year, hasFile: !!file });

        if (!id || !program_type || !year) {
            console.error("Validation failed: Missing required fields");
            return Response.json(
                { error: "ID, program type, and year are required" },
                { status: 400 }
            );
        }

        // Get current record
        const [rows] = await pool.execute(
            "SELECT * FROM syllabus_workload WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return Response.json(
                { error: "Syllabus not found" },
                { status: 404 }
            );
        }

        const currentRecord = rows[0];
        let fileDbPath = currentRecord.file_url;

        /* ---------- HANDLE FILE REPLACEMENT (if provided) ---------- */
        if (file) {
            console.log("New file provided, replacing old file...");

            // Validate file type
            if (!file.name.toLowerCase().endsWith(".pdf")) {
                return Response.json(
                    { error: "Only PDF files are allowed" },
                    { status: 400 }
                );
            }

            // Delete old file
            try {
                const oldFilePath = path.join(process.cwd(), "public", currentRecord.file_url);
                await unlink(oldFilePath);
                console.log("Old file deleted:", oldFilePath);
            } catch (fileErr) {
                console.error("Error deleting old file:", fileErr);
                // Continue even if old file deletion fails
            }

            // Upload new file
            const uploadDir = path.join(process.cwd(), "public/uploads/syllabus");
            await mkdir(uploadDir, { recursive: true });

            const fileExt = file.name.split(".").pop();
            const fileName = `${currentRecord.dept_id}_${program_type}_${year}_${Date.now()}.${fileExt}`;
            const filePath = path.join(uploadDir, fileName);
            const fileBuffer = Buffer.from(await file.arrayBuffer());
            await writeFile(filePath, fileBuffer);

            fileDbPath = `/uploads/syllabus/${fileName}`;
            console.log("New file uploaded:", fileDbPath);
        }

        /* ---------- UPDATE DATABASE ---------- */
        console.log("Updating database...");
        await pool.execute(
            "UPDATE syllabus_workload SET program_type = ?, year = ?, file_url = ? WHERE id = ?",
            [program_type, year, fileDbPath, id]
        );

        console.log("Database updated successfully");

        return Response.json({
            success: true,
            message: "Syllabus updated successfully",
        });

    } catch (err) {
        console.error("=== UPDATE SYLLABUS-WORKLOAD API ERROR ===");
        console.error("Error name:", err.name);
        console.error("Error message:", err.message);
        console.error("Error stack:", err.stack);
        return Response.json(
            { error: "Server error", details: err.message },
            { status: 500 }
        );
    }
}
