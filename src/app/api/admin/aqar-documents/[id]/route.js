import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single AQAR document
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM aqar_documents WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Document not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch document' }, { status: 500 });
  }
}

// PUT - Update AQAR document
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const academic_year = formData.get('academic_year');
    const title = formData.get('title');
    const pdfFile = formData.get('file');

    // Get existing record
    const [existing] = await db.query('SELECT pdf_url FROM aqar_documents WHERE id = ?', [id]);

    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Document not found' }, { status: 404 });
    }

    let pdf_url = existing[0].pdf_url;

    // If new file is uploaded
    if (pdfFile && typeof pdfFile !== 'string') {
      // Delete old file
      if (pdf_url) {
        const oldPath = path.join(process.cwd(), 'public', pdf_url);
        try {
          await unlink(oldPath);
        } catch (err) {
          console.log('Old file not found:', oldPath);
        }
      }

      // Upload new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'aqar', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdf_url = `/uploads/aqar/pdf/${fileName}`;
    }

    // Update database
    await db.query(
      'UPDATE aqar_documents SET academic_year = ?, title = ?, pdf_url = ? WHERE id = ?',
      [academic_year, title, pdf_url, id]
    );

    return NextResponse.json({
      success: true,
      message: 'Document updated successfully'
    });
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update document' }, { status: 500 });
  }
}

// DELETE - Delete AQAR document
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get PDF URL before deleting
    const [rows] = await db.query(
      'SELECT pdf_url FROM aqar_documents WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Document not found' },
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
    await db.query('DELETE FROM aqar_documents WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting document:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete document' },
      { status: 500 }
    );
  }
}
