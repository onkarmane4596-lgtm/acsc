import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single Academic Calendar record
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM academic_calendar WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch record' }, { status: 500 });
  }
}

// PUT - Update Academic Calendar record
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const title = formData.get('title');
    const pdfFile = formData.get('file');

    // Get existing record for cleanup
    const [existing] = await db.query('SELECT pdf_url FROM academic_calendar WHERE id = ?', [id]);

    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    let pdf_url = existing[0].pdf_url;

    // If new file is uploaded
    if (pdfFile && typeof pdfFile !== 'string') {
      // 1. Delete old file
      if (pdf_url) {
        const oldPath = path.join(process.cwd(), 'public', pdf_url);
        try {
          await unlink(oldPath);
        } catch (err) {
          console.log('Old file not found:', oldPath);
        }
      }

      // 2. Upload new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'academic-calendar', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdf_url = `/uploads/academic-calendar/pdf/${fileName}`;
    }

    // Update database
    await db.query(
      'UPDATE academic_calendar SET academic_year = ?, title = ?, pdf_url = ? WHERE id = ?',
      [academic_year, title, pdf_url, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Record updated successfully'
    });
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update record' }, { status: 500 });
  }
}

// DELETE - Delete Academic Calendar record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get PDF URL before deleting
    const [rows] = await db.query(
      'SELECT pdf_url FROM academic_calendar WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Record not found' },
        { status: 404 }
      );
    }

    // Delete PDF file
    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try {
        await unlink(filePath);
      } catch (err) {
        console.log('File not found or already deleted:', filePath);
      }
    }

    // Delete from database
    await db.query('DELETE FROM academic_calendar WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting record:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete record' },
      { status: 500 }
    );
  }
}
