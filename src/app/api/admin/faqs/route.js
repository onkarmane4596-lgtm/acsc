
import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET - Fetch all FAQs
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM faqs ORDER BY created_at DESC"
    );
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch FAQs" },
      { status: 500 }
    );
  }
}

// POST - Create new FAQ
export async function POST(request) {
  try {
    const { question, answer } = await request.json();

    if (!question || !answer) {
      return NextResponse.json(
        { success: false, error: "Question and Answer are required" },
        { status: 400 }
      );
    }

    const [result] = await db.query(
      "INSERT INTO faqs (question, answer) VALUES (?, ?)",
      [question, answer]
    );

    return NextResponse.json({
      success: true,
      message: "FAQ added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error adding FAQ:", error);
    return NextResponse.json(
      { success: false, error: "Failed to add FAQ" },
      { status: 500 }
    );
  }
}
