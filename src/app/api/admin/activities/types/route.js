import { NextResponse } from 'next/server';
import db from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query('SELECT DISTINCT activity_type FROM activities ORDER BY activity_type ASC');
    const types = rows.map(r => r.activity_type);
    
    // Add some defaults if empty
    const defaultTypes = ["Cultural", "Sports", "Technical", "Seminar", "Workshop", "NSS", "NCC"];
    const finalTypes = Array.from(new Set([...defaultTypes, ...types]));

    return NextResponse.json({ success: true, data: finalTypes });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch activity types' }, { status: 500 });
  }
}
