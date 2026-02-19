import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
    try {
        const [rows] = await pool.query("SELECT * FROM feedback_links ORDER BY created_at DESC");
        return NextResponse.json(rows);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const { title, url, year, type } = await request.json();
        const [result] = await pool.query(
            "INSERT INTO feedback_links (title, url, year, type) VALUES (?, ?, ?, ?)",
            [title, url, year, type]
        );
        return NextResponse.json({ id: result.insertId, title, url, year, type }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
