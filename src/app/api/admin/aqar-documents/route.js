import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all AQAR documents
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM aqar_documents ORDER BY academic_year DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch AQAR documents' }, { status: 500 });
  }
}

// POST - Create new AQAR document
export async function POST(request) {
  try {
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const title = formData.get('title');
    const pdfFile = formData.get('file');

    if (!academic_year || !title || !pdfFile) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    // Create upload directory: uploads/aqar/pdf
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'aqar', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/aqar/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO aqar_documents (academic_year, title, pdf_url) VALUES (?, ?, ?)',
      [academic_year, title, pdfUrl]
    );

    return NextResponse.json({
      success: true,
      message: 'AQAR document added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding AQAR document:', error);
    return NextResponse.json({ success: false, error: 'Failed to add AQAR document' }, { status: 500 });
  }
}
