import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all IQAC Minutes/Reports
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const year = searchParams.get('year');

    let query = 'SELECT * FROM iqac_minutes WHERE 1=1';
    const params = [];

    if (type) {
      query += ' AND type = ?';
      params.push(type);
    }

    if (year) {
      query += ' AND year = ?';
      params.push(year);
    }

    query += ' ORDER BY year DESC, created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch IQAC documents' },
      { status: 500 }
    );
  }
}

// POST - Create new IQAC Minute/Report
export async function POST(request) {
  try {
    const formData = await request.formData();
    const type = formData.get('type');
    const year = formData.get('year');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!type || !year || !pdfFile || !author) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'IQAC Minutes', 'pdf');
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
    const pdfUrl = `/uploads/IQAC Minutes/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO iqac_minutes (type, year, pdf_url, author) VALUES (?, ?, ?, ?)',
      [type, year, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Document added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding IQAC document:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add IQAC document' },
      { status: 500 }
    );
  }
}
