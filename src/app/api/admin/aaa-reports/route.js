import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all AAA Reports with optional search
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchYear = searchParams.get('year');

    let query = 'SELECT * FROM aaa_reports WHERE 1=1';
    const params = [];

    if (searchYear) {
      query += ' AND year = ?';
      params.push(searchYear);
    }

    query += ' ORDER BY year DESC, created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch AAA reports' },
      { status: 500 }
    );
  }
}

// POST - Create new AAA Report
export async function POST(request) {
  try {
    const formData = await request.formData();
    const year = formData.get('year');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!year || !pdfFile || !author) {
      return NextResponse.json(
        { success: false, error: 'Year and PDF are required' },
        { status: 400 }
      );
    }

    // Create upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'AAA Reports', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Store URL path in database
    const pdfUrl = `/uploads/AAA Reports/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO aaa_reports (year, pdf_url, author) VALUES (?, ?, ?)',
      [year, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'AAA Report added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding AAA report:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add AAA report' },
      { status: 500 }
    );
  }
}
