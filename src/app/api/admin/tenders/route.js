import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all tenders
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM tenders ORDER BY created_at DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch tenders' }, { status: 500 });
  }
}

// POST - Create new tender
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const start_date = formData.get('start_date');
    const end_date = formData.get('end_date');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!name || !year || !start_date || !end_date || !pdfFile) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    // Create upload directory: uploads/Tenders/[year]
    // Sanitize year for folder name
    const sanitizedYear = year.replace(/[/\\]/g, '-'); 
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Tenders', sanitizedYear);
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/Tenders/${sanitizedYear}/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO tenders (name, year, start_date, end_date, pdf_url, author) VALUES (?, ?, ?, ?, ?, ?)',
      [name, year, start_date, end_date, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Tender added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding tender:', error);
    return NextResponse.json({ success: false, error: 'Failed to add tender' }, { status: 500 });
  }
}
