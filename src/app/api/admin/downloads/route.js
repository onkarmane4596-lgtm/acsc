import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all downloads
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM downloads ORDER BY created_at DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch downloads' }, { status: 500 });
  }
}

// POST - Create new download
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!name || !pdfFile) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    // Create upload directory
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'download', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const fileUrl = `/uploads/download/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO downloads (name, file_url, author) VALUES (?, ?, ?)',
      [name, fileUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Download added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding download:', error);
    return NextResponse.json({ success: false, error: 'Failed to add download' }, { status: 500 });
  }
}
