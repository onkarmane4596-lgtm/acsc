import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single NIRF record
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM nirf_records WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch record' }, { status: 500 });
  }
}

// PUT - Update NIRF record
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const ranking = formData.get('ranking');
    const pdfFile = formData.get('file');

    // Get existing record to handle file cleanup if replacing
    const [existing] = await db.query('SELECT report_url FROM nirf_records WHERE id = ?', [id]);

    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    let report_url = existing[0].report_url;

    // If a new file is uploaded
    if (pdfFile && typeof pdfFile !== 'string') {
      // 1. Delete old file
      if (report_url) {
        const oldPath = path.join(process.cwd(), 'public', report_url);
        try {
          await unlink(oldPath);
        } catch (err) {
          console.log('Old file not found:', oldPath);
        }
      }

      // 2. Upload new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'nirf', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      report_url = `/uploads/nirf/pdf/${fileName}`;
    }

    // Update database
    await db.query(
      'UPDATE nirf_records SET academic_year = ?, ranking = ?, report_url = ? WHERE id = ?',
      [academic_year, ranking, report_url, id]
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

// DELETE - Delete NIRF record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get report URL before deleting
    const [rows] = await db.query(
      'SELECT report_url FROM nirf_records WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'NIRF record not found' },
        { status: 404 }
      );
    }

    // Delete PDF file
    if (rows[0].report_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].report_url);
      try {
        await unlink(filePath);
      } catch (err) {
        console.log('File not found or already deleted:', filePath);
      }
    }

    // Delete from database
    await db.query('DELETE FROM nirf_records WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'NIRF record deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting NIRF record:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete NIRF record' },
      { status: 500 }
    );
  }
}
