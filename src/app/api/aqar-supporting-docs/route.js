import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unstable_cache } from "next/cache";

const getCachedAQARSupportingDocs = unstable_cache(
    async () => {
        try {
            const [rows] = await db.query('SELECT id, year, criterion_title, criteria_subpoint, metric_no, metric_description, pdf_url, created_at FROM aqar_supporting_docs ORDER BY year DESC, criterion_title ASC, metric_no ASC');
            return rows;
        } catch (error) {
            console.error("Database Error:", error);
            throw error;
        }
    },
    ["aqar-supporting-docs-cache"],
    { revalidate: 60, tags: ["aqar-supporting-docs"] }
);

export async function GET() {
    try {
        const rows = await getCachedAQARSupportingDocs();
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ success: false, error: 'Failed to fetch AQAR supporting documents' }, { status: 500 });
    }
}
