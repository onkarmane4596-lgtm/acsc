import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unstable_cache } from "next/cache";

// Cache the database query
const getCachedAnnouncements = unstable_cache(
    async () => {
        // Map existing table columns to expected frontend format
        // schema: id, title, category, image_path, pdf_path, author, notice_date
        // expected: id, title, type, date, priority, description, pdfUrl
        const query = `
            SELECT 
                id, 
                title, 
                category as type, 
                notice_date as date, 
                pdf_path as pdfUrl, 
                'medium' as priority, 
                COALESCE(title, '') as description
            FROM announcements 
            ORDER BY notice_date DESC, created_at DESC
        `;

        const [rows] = await db.query(query);
        return rows;
    },
    ["announcements-cache"],
    { revalidate: 60, tags: ["announcements"] }
);

// GET all announcements
export async function GET() {
    try {
        const rows = await getCachedAnnouncements();
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Error fetching announcements:", error);

        // Handle missing table
        if (error.code === 'ER_NO_SUCH_TABLE' || error.errno === 1146) {
            return NextResponse.json({ success: true, data: [] });
        }

        return NextResponse.json(
            { success: false, message: "Error fetching announcements: " + error.message },
            { status: 500 }
        );
    }
}
