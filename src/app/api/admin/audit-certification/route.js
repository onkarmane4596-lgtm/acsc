import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all Audit & Certifications
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let query = 'SELECT * FROM audit_certification WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY year DESC, created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch audit records' },
      { status: 500 }
    );
  }
}

// POST - Create new Audit & Certification record
export async function POST(request) {
  try {
    const formData = await request.formData();
    const category = formData.get('category');
    const year = formData.get('year');
    const title = formData.get('title');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!category || !pdfFile) {
      return NextResponse.json(
        { success: false, error: 'Category and PDF are required' },
        { status: 400 }
      );
    }

    // Create upload directory
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Audit-Certification', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    // Save PDF file
    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/Audit-Certification/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO audit_certification (category, year, title, pdf_url, author) VALUES (?, ?, ?, ?, ?)',
      [category, year, title, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Record added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding audit record:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add audit record' },
      { status: 500 }
    );
  }
}
