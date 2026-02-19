import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all Academic Calendar records
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM academic_calendar ORDER BY academic_year DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch Academic Calendar' }, { status: 500 });
  }
}

// POST - Create new Academic Calendar record
export async function POST(request) {
  try {
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const title = formData.get('title');
    const pdfFile = formData.get('file');

    if (!academic_year || !title || !pdfFile) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    // Create upload directory: uploads/academic-calendar/pdf
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'academic-calendar', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/academic-calendar/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO academic_calendar (academic_year, title, pdf_url) VALUES (?, ?, ?)',
      [academic_year, title, pdfUrl]
    );

    return NextResponse.json({
      success: true,
      message: 'Academic Calendar added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding Academic Calendar:', error);
    return NextResponse.json({ success: false, error: 'Failed to add Academic Calendar' }, { status: 500 });
  }
}
