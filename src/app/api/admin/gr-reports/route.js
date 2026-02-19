import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all GR Reports with optional search
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchYear = searchParams.get('year');
    const searchName = searchParams.get('name');

    let query = 'SELECT * FROM gr_reports WHERE 1=1';
    const params = [];

    if (searchYear) {
      query += ' AND year = ?';
      params.push(searchYear);
    }

    if (searchName) {
      query += ' AND name LIKE ?';
      params.push(`%${searchName}%`);
    }

    query += ' ORDER BY year DESC, created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch GR reports' },
      { status: 500 }
    );
  }
}

// POST - Create new GR Report
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!name || !year || !pdfFile || !author) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Gr Reports', 'pdf');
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
    const pdfUrl = `/uploads/Gr Reports/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO gr_reports (name, year, pdf_url, author) VALUES (?, ?, ?, ?)',
      [name, year, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'GR Report added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding GR report:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add GR report' },
      { status: 500 }
    );
  }
}
