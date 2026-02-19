import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all NIRF records
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM nirf_records ORDER BY academic_year DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch NIRF records' }, { status: 500 });
  }
}

// POST - Create new NIRF record
export async function POST(request) {
  try {
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const ranking = formData.get('ranking');
    const pdfFile = formData.get('file'); // The frontend uses "file"

    if (!academic_year || !pdfFile) {
      return NextResponse.json({ success: false, error: 'Academic year and PDF file are required' }, { status: 400 });
    }

    // Create upload directory: uploads/nirf/pdf
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'nirf', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/nirf/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO nirf_records (academic_year, ranking, report_url) VALUES (?, ?, ?)',
      [academic_year, ranking, pdfUrl]
    );

    return NextResponse.json({
      success: true,
      message: 'NIRF record added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding NIRF record:', error);
    return NextResponse.json({ success: false, error: 'Failed to add NIRF record' }, { status: 500 });
  }
}
