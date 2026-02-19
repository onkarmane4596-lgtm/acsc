import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch all AQAR Supporting Documents
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchYear = searchParams.get('year');
    const searchMetric = searchParams.get('metric');

    let query = 'SELECT * FROM aqar_supporting_docs WHERE 1=1';
    const params = [];

    if (searchYear && searchYear !== 'all') {
      query += ' AND year = ?';
      params.push(searchYear);
    }

    if (searchMetric) {
      query += ' AND (metric_no LIKE ? OR criterion_title LIKE ?)';
      params.push(`%${searchMetric}%`, `%${searchMetric}%`);
    }

    query += ' ORDER BY year DESC, created_at DESC';

    const [rows] = await db.query(query, params);

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch AQAR documents' },
      { status: 500 }
    );
  }
}

// POST - Create new AQAR Supporting Document
export async function POST(request) {
  try {
    const formData = await request.formData();
    const year = formData.get('year');
    const criterion_title = formData.get('criterion_title');
    const criteria_subpoint = formData.get('criteria_subpoint');
    const metric_no = formData.get('metric_no');
    const metric_description = formData.get('metric_description');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!year || !criterion_title || !pdfFile) {
      return NextResponse.json(
        { success: false, error: 'Year, Criterion Title and PDF are required' },
        { status: 400 }
      );
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'AQAR-Support', 'pdf');
    await mkdir(uploadDir, { recursive: true });

    const timestamp = Date.now();
    const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);

    const bytes = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const pdfUrl = `/uploads/AQAR-Support/pdf/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO aqar_supporting_docs (year, criterion_title, criteria_subpoint, metric_no, metric_description, pdf_url, author) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [year, criterion_title, criteria_subpoint, metric_no, metric_description, pdfUrl, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Document added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding AQAR document:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add document' },
      { status: 500 }
    );
  }
}
