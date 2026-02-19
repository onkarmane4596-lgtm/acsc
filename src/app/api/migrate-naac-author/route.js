
import { NextResponse } from 'next/server';
import db from "@/lib/db";

export async function GET() {
  try {
    const docsSql = `
    ALTER TABLE naac_docs ADD COLUMN IF NOT EXISTS author VARCHAR(255);
    `;

    const certsSql = `
    ALTER TABLE naac_certificates ADD COLUMN IF NOT EXISTS author VARCHAR(255);
    `;
    
    await db.query(docsSql);
    await db.query(certsSql);
    
    return NextResponse.json({ success: true, message: "NAAC tables updated with author column." });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
