import pool from "@/lib/db";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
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

        let pdf_path = null;

        // Handle PDF upload if link_type is 'pdf'
        if (link_type === "pdf" && pdfFile && pdfFile.name) {
            const uploadDir = path.join(process.cwd(), "public/uploads/publications");
            await mkdir(uploadDir, { recursive: true });

            const ext = pdfFile.name.split(".").pop();
            const fileName = `${dept_id}_${Date.now()}.${ext}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await pdfFile.arrayBuffer());
            await writeFile(filePath, buffer);
            pdf_path = `/uploads/publications/${fileName}`;
        }

        // Get next display order
        const [maxOrder] = await pool.execute(
            "SELECT COALESCE(MAX(display_order), -1) + 1 as next_order FROM dept_research_publications WHERE dept_id = ?",
            [dept_id]
        );
        const displayOrder = maxOrder[0].next_order;

        await pool.execute(
            "INSERT INTO dept_research_publications (dept_id, title, journal, authors, year, link_type, link_url, pdf_path, display_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [dept_id, title, journal, authors, year, link_type, link_url, pdf_path, displayOrder]
        );

        return NextResponse.json(
            { success: true, message: "Publication added successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Research Publications Add API Error:", error);
        return NextResponse.json(
            { error: "Failed to add publication", details: error.message },
            { status: 500 }
        );
    }
}
