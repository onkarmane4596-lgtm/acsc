import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single collaboration record
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      'SELECT * FROM collaboration_linkages WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Collaboration record not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch collaboration' },
      { status: 500 }
    );
  }
}

// PUT - Update collaboration record
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const title = formData.get('title');
    const period = formData.get('period');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    const [existing] = await db.query(
      'SELECT pdf_url FROM collaboration_linkages WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    let pdfUrl = existing[0].pdf_url;

    if (pdfFile && pdfFile.size > 0) {
      if (existing[0].pdf_url) {
        const oldFilePath = path.join(process.cwd(), 'public', existing[0].pdf_url);
        try { await unlink(oldFilePath); } catch (err) { console.log('Old file not found'); }
      }

      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Collaboration', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdfUrl = `/uploads/Collaboration/pdf/${fileName}`;
    }

    await db.query(
      'UPDATE collaboration_linkages SET title = ?, period = ?, pdf_url = ?, author = ? WHERE id = ?',
      [title, period, pdfUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    console.error('Error updating collaboration:', error);
    return NextResponse.json({ success: false, error: 'Update failed' }, { status: 500 });
  }
}

// DELETE - Delete collaboration record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      'SELECT pdf_url FROM collaboration_linkages WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Record not found' }, { status: 404 });
    }

    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try { await unlink(filePath); } catch (err) { console.log('File not found'); }
    }

    await db.query('DELETE FROM collaboration_linkages WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    console.error('Error deleting collaboration:', error);
    return NextResponse.json({ success: false, error: 'Delete failed' }, { status: 500 });
  }
}
