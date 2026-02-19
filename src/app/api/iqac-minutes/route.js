import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unstable_cache } from "next/cache";

// Cache the database query
const getCachedIQACMinutes = unstable_cache(
    async () => {
        const query = `
            SELECT id, type, year, pdf_url, author, created_at, updated_at 
            FROM iqac_minutes 
            ORDER BY year DESC, created_at DESC
        `;
        const [rows] = await db.query(query);
        return rows;
    },
    ["iqac-minutes-cache"],
    { revalidate: 60, tags: ["iqac-minutes"] }
);

export async function GET() {
    try {
        const rows = await getCachedIQACMinutes();
        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Error fetching IQAC minutes:", error);
        return NextResponse.json(
            { success: false, message: "Error fetching IQAC minutes: " + error.message },
            { status: 500 }
        );
    }
}
