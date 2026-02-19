import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET all alerts
export async function GET() {
    try {
        console.log("Fetching IQAC alerts API hit");
        const [alerts] = await db.execute("SELECT * FROM iqac_alerts ORDER BY created_at DESC");
        console.log(`Fetched ${alerts.length} alerts from DB`);
        return NextResponse.json({ success: true, data: alerts });
    } catch (error) {
        console.error("Error fetching IQAC alerts:", error);

        // If table doesn't exist, return empty array instead of error
        // Check for various error codes that might indicate missing table 
        if (error.code === 'ER_NO_SUCH_TABLE' || error.errno === 1146) {
            return NextResponse.json({ success: true, data: [] });
        }

        // Return JSON error, not HTML
        return NextResponse.json(
            { success: false, message: "Error fetching alerts: " + error.message },
            { status: 500 }
        );
    }
}

// PUT to mark as read
export async function PUT(req) {
    try {
        const body = await req.json();
        const { id, markAll } = body;

        if (markAll) {
            await db.query("UPDATE iqac_alerts SET is_read = TRUE");
            return NextResponse.json({ success: true, message: "All alerts marked as read" });
        }

        if (id) {
            await db.query("UPDATE iqac_alerts SET is_read = TRUE WHERE id = ?", [id]);
            return NextResponse.json({ success: true, message: "Alert marked as read" });
        }

        return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });

    } catch (error) {
        console.error("Error updating alert:", error);
        return NextResponse.json({ success: false, message: "Error updating alert" }, { status: 500 });
    }
}

// POST new alert (for testing or internal use)
export async function POST(req) {
    try {
        const body = await req.json();
        const { title, description, department, url } = body;

        await db.query(
            "INSERT INTO iqac_alerts (title, description, department, url) VALUES (?, ?, ?, ?)",
            [title, description, department, url]
        );

        return NextResponse.json({ success: true, message: "Alert created" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Error creating alert" }, { status: 500 });
    }
}
