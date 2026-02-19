
import { NextResponse } from 'next/server';
import db from "@/lib/db";

export async function GET() {
  try {
    console.log("Altering admin_users table...");
    try {
        await db.query("ALTER TABLE admin_users ADD COLUMN role VARCHAR(50) DEFAULT 'staff' AFTER dept_name");
        return NextResponse.json({ success: true, message: "Column 'role' added successfully." });
    } catch (err) {
        if (err.code === 'ER_DUP_FIELDNAME') {
            return NextResponse.json({ success: true, message: "Column 'role' already exists." });
        } else {
            throw err;
        }
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
