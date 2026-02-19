import { NextResponse } from "next/server";
import db from "@/lib/db";
import { unstable_cache } from "next/cache";

export const dynamic = 'force-dynamic'; // Ensure dynamic behavior if not using cache effectively, but we will try cache first

const getCachedCertificates = unstable_cache(
    async () => {
        try {
            const [rows] = await db.query(
                "SELECT id, title, file_path, created_at, cycle, cgpa, file_url FROM naac_certificates ORDER BY created_at DESC"
            );
            return rows;
        } catch (error) {
            console.error("Database Error:", error);
            throw error;
        }
    },
    ["naac-certificates-cache"],
    { revalidate: 60, tags: ["naac-certificates"] }
);

export async function GET() {
    try {
        // Try uncached first if issues persist, but plan said cache
        // using the cached function
        const data = await getCachedCertificates();
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: "Failed to fetch certificates" },
            { status: 500 }
        );
    }
}
