import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single record
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      'SELECT * FROM audit_certification WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Record not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch record' },
      { status: 500 }
    );
  }
}

// PUT - Update record
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const category = formData.get('category');
    const year = formData.get('year');
    const title = formData.get('title');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    // Get existing record
    const [existing] = await db.query(
      'SELECT pdf_url FROM audit_certification WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Record not found' },
        { status: 404 }
      );
    }

    let pdfUrl = existing[0].pdf_url;

    if (pdfFile && pdfFile.size > 0) {
      // Delete old file
      if (existing[0].pdf_url) {
        const oldFilePath = path.join(process.cwd(), 'public', existing[0].pdf_url);
        try { await unlink(oldFilePath); } catch (err) { console.log('Old file not found'); }
      }

      // Upload new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Audit-Certification', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdfUrl = `/uploads/Audit-Certification/pdf/${fileName}`;
    }

    await db.query(
      'UPDATE audit_certification SET category = ?, year = ?, title = ?, pdf_url = ?, author = ? WHERE id = ?',
      [category, year, title, pdfUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Record updated successfully' });
  } catch (error) {
    console.error('Error updating record:', error);
    return NextResponse.json({ success: false, error: 'Failed to update record' }, { status: 500 });
  }
}

// DELETE - Delete record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const [rows] = await db.query(
      'SELECT pdf_url FROM audit_certification WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try { await unlink(filePath); } catch (err) { console.log('File not found'); }
    }

    await db.query('DELETE FROM audit_certification WHERE id = ?', [id]);

    return NextResponse.json({ success: true, message: 'Record deleted successfully' });
  } catch (error) {
    console.error('Error deleting record:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete record' }, { status: 500 });
  }
}
