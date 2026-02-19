import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all Collaboration & Linkages
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');

    let query = 'SELECT * FROM collaboration_linkages WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND title LIKE ?';
      params.push(`%${search}%`);
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch collaboration records' },
      { status: 500 }
    );
  }
}

// POST - Create new Collaboration & Linkage
export async function POST(request) {
  try {
    const formData = await request.formData();
    const title = formData.get('title');
    const period = formData.get('period');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!title || !period || !pdfFile) {
      return NextResponse.json(
        { success: false, error: 'Title, period, and PDF are required' },
        { status: 400 }
      );
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Collaboration', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/Collaboration/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO collaboration_linkages (title, period, pdf_url, author) VALUES (?, ?, ?, ?)',
      [title, period, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Collaboration added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding collaboration:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add collaboration record' },
      { status: 500 }
    );
  }
}
