import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unstable_cache } from "next/cache";

const getCachedAQARDocuments = unstable_cache(
    async () => {
        try {
            const [rows] = await db.query('SELECT id, academic_year, title, pdf_url, created_at, updated_at FROM aqar_documents ORDER BY academic_year DESC, created_at DESC');
            return rows;
        } catch (error) {
            console.error("Database Error:", error);
            throw error;
        }
    },
    ["aqar-documents-cache"],
    { revalidate: 60, tags: ["aqar-documents"] }
);

export async function GET() {
    try {
        const rows = await getCachedAQARDocuments();
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ success: false, error: 'Failed to fetch AQAR documents' }, { status: 500 });
    }
}
