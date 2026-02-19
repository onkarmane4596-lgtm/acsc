import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
    try {
        // Queries to get counts from various tables
        const queries = {
            departments: "SELECT COUNT(*) as count FROM department", // Verified table name
            faculty: "SELECT COUNT(*) as count FROM dept_faculty", // Verified table name
            news: "SELECT COUNT(*) as count FROM newspapers", // Verified table name
            notices: "SELECT COUNT(*) as count FROM notices", // Verified table name
            users: "SELECT COUNT(*) as count FROM admin_users", // Verified table name for Admin
            gallery: "SELECT COUNT(*) as count FROM gallery", // Best guess
        };

        const stats = {};

        // Execute all queries in parallel
        await Promise.all(
            Object.entries(queries).map(async ([key, query]) => {
                try {
                    const [rows] = await pool.query(query);
                    stats[key] = rows[0].count;
                } catch (err) {
                    console.error(`Error fetching stats for ${key}:`, err);
                    stats[key] = 0; // Default to 0 if table doesn't exist or error
                }
            })
        );

        return NextResponse.json(stats);
    } catch (error) {
        console.error("Dashboard Stats API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch dashboard statistics" },
            { status: 500 }
        );
    }
}
