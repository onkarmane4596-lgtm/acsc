import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
        const { id } = params;
        const data = await req.formData();
        const dept_id = data.get("dept_id");
        const title = data.get("title");
        const journal = data.get("journal");
        const authors = data.get("authors");
        const year = data.get("year");
        const link_type = data.get("link_type");
        const link_url = data.get("link_url");
        const pdfFile = data.get("pdf");

        if (!dept_id || !title || !journal || !authors || !year || !link_type) {
            return NextResponse.json(
                { error: "All required fields must be provided" },
                { status: 400 }
            );
        }

        // Verify ownership
        const [existing] = await pool.execute(
            "SELECT * FROM dept_research_publications WHERE id = ? AND dept_id = ?",
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json(
                { error: "Publication not found or access denied" },
                { status: 404 }
            );
        }

        let pdf_path = existing[0].pdf_path;

        // Handle PDF replacement if new file uploaded
        if (link_type === "pdf" && pdfFile && pdfFile.name) {
            // Delete old PDF if exists
            if (pdf_path) {
                try {
                    const oldPath = path.join(process.cwd(), "public", pdf_path);
                    await unlink(oldPath);
                } catch (err) {
                    console.error("Error deleting old PDF:", err);
                }
            }

            const uploadDir = path.join(process.cwd(), "public/uploads/publications");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdfFile.name.split(".").pop();
            const fileName = `${dept_id}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await pdfFile.arrayBuffer());
            await writeFile(filePath, buffer);
            pdf_path = `/uploads/publications/${fileName}`;
        }

        await pool.execute(
            "UPDATE dept_research_publications SET title = ?, journal = ?, authors = ?, year = ?, link_type = ?, link_url = ?, pdf_path = ? WHERE id = ? AND dept_id = ?",
            [title, journal, authors, year, link_type, link_url, pdf_path, id, dept_id]
        );

        return NextResponse.json(
            { success: true, message: "Publication updated successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Research Publications Update API Error:", error);
        return NextResponse.json(
            { error: "Failed to update publication", details: error.message },
            { status: 500 }
        );
    }
}
