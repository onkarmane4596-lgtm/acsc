
import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET - Fetch Single FAQ by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      "SELECT * FROM faqs WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: "FAQ not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Error fetching FAQ:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch FAQ" },
      { status: 500 }
    );
  }
}

// PUT - Update FAQ
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { question, answer } = await request.json();

    if (!question || !answer) {
      return NextResponse.json(
        { success: false, error: "Question and Answer are required" },
        { status: 400 }
      );
    }

    await db.query(
      "UPDATE faqs SET question = ?, answer = ? WHERE id = ?",
      [question, answer, id]
    );

    return NextResponse.json({
      success: true,
      message: "FAQ updated successfully",
    });
  } catch (error) {
    console.error("Error updating FAQ:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update FAQ" },
      { status: 500 }
    );
  }
}

// DELETE - Remove FAQ
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    await db.query("DELETE FROM faqs WHERE id = ?", [id]);

    return NextResponse.json({
      success: true,
      message: "FAQ deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting FAQ:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete FAQ" },
      { status: 500 }
    );
  }
}
