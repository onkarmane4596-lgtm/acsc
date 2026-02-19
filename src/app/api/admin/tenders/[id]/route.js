import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single tender
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM tenders WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Tender not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch tender' }, { status: 500 });
  }
}

// PUT - Update tender
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const start_date = formData.get('start_date');
    const end_date = formData.get('end_date');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    // Get existing record
    const [existing] = await db.query('SELECT pdf_url FROM tenders WHERE id = ?', [id]);
    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Tender not found' }, { status: 404 });
    }

    let pdfUrl = existing[0].pdf_url;

    if (pdfFile && pdfFile.size > 0) {
      // Delete old file
      if (existing[0].pdf_url) {
        const oldPath = path.join(process.cwd(), 'public', existing[0].pdf_url);
        try { await unlink(oldPath); } catch (err) { console.log('Old file cleanup skipped'); }
      }

      // Save new file
      const sanitizedYear = year.replace(/[/\\]/g, '-'); 
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Tenders', sanitizedYear);
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdfUrl = `/uploads/Tenders/${sanitizedYear}/${fileName}`;
    }

    await db.query(
      'UPDATE tenders SET name = ?, year = ?, start_date = ?, end_date = ?, pdf_url = ?, author = ? WHERE id = ?',
      [name, year, start_date, end_date, pdfUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Tender updated successfully' });
  } catch (error) {
    console.error('Error updating tender:', error);
    return NextResponse.json({ success: false, error: 'Failed to update tender' }, { status: 500 });
  }
}

// DELETE - Delete tender
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const [rows] = await db.query('SELECT pdf_url FROM tenders WHERE id = ?', [id]);
    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Tender not found' }, { status: 404 });
    }

    // Delete file
    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try { await unlink(filePath); } catch (err) { console.log('File cleanup skipped'); }
    }

    await db.query('DELETE FROM tenders WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Tender deleted successfully' });
  } catch (error) {
    console.error('Error deleting tender:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete tender' }, { status: 500 });
  }
}
