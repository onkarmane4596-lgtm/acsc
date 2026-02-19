import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET() {
    console.log("GET /api/downloads request received");
    try {
        const [rows] = await pool.execute(
            "SELECT id, name, file_url, author, created_at, updated_at FROM downloads ORDER BY created_at DESC"
        );

        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("GET Downloads Error:", error);
        return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const { name, file_url, author } = await req.json();

        if (!name || !file_url) {
            return NextResponse.json({ error: "Name and File URL are required" }, { status: 400 });
        }

        await pool.execute(
            "INSERT INTO downloads (name, file_url, author) VALUES (?, ?, ?)",
            [name, file_url, author || 'Admin']
        );

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("POST Download Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const { id } = await req.json();
        if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });

        await pool.execute("DELETE FROM downloads WHERE id = ?", [id]);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("DELETE Download Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
