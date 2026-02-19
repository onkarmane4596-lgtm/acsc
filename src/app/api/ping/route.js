import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
    console.log("PING /api/ping request received");
    return NextResponse.json({ success: true, message: "pong" });
}
