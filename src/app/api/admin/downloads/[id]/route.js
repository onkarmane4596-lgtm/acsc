import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single download
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM downloads WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Download not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch download' }, { status: 500 });
  }
}

// PUT - Update download
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const name = formData.get('name');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    // Get existing record to handle file replacement
    const [existing] = await db.query('SELECT file_url FROM downloads WHERE id = ?', [id]);
    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Download not found' }, { status: 404 });
    }

    let fileUrl = existing[0].file_url;

    if (pdfFile && pdfFile.size > 0) {
      // Delete old file
      if (existing[0].file_url) {
        const oldPath = path.join(process.cwd(), 'public', existing[0].file_url);
        try { await unlink(oldPath); } catch (err) { console.log('Old file cleanup skipped'); }
      }

      // Save new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'download', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      fileUrl = `/uploads/download/pdf/${fileName}`;
    }

    await db.query(
      'UPDATE downloads SET name = ?, file_url = ?, author = ? WHERE id = ?',
      [name, fileUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Download updated successfully' });
  } catch (error) {
    console.error('Error updating download:', error);
    return NextResponse.json({ success: false, error: 'Failed to update download' }, { status: 500 });
  }
}

// DELETE - Delete download
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const [rows] = await db.query('SELECT file_url FROM downloads WHERE id = ?', [id]);
    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Download not found' }, { status: 404 });
    }

    // Delete file
    if (rows[0].file_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].file_url);
      try { await unlink(filePath); } catch (err) { console.log('File cleanup skipped'); }
    }

    await db.query('DELETE FROM downloads WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Download deleted successfully' });
  } catch (error) {
    console.error('Error deleting download:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete download' }, { status: 500 });
  }
}
