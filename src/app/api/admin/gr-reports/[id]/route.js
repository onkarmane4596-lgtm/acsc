import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink } from 'fs/promises';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single GR Report
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query(
      'SELECT * FROM gr_reports WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'GR Report not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch GR report' },
      { status: 500 }
    );
  }
}

// PUT - Update GR Report
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    if (!name || !year || !author) {
      return NextResponse.json(
        { success: false, error: 'Name, year, and author are required' },
        { status: 400 }
      );
    }

    // Get existing record
    const [existing] = await db.query(
      'SELECT pdf_url FROM gr_reports WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return NextResponse.json(
        { success: false, error: 'GR Report not found' },
        { status: 404 }
      );
    }

    let pdfUrl = existing[0].pdf_url;

    // If new PDF file is uploaded
    if (pdfFile && pdfFile.size > 0) {
      // Delete old file
      if (existing[0].pdf_url) {
        const oldFilePath = path.join(process.cwd(), 'public', existing[0].pdf_url);
        try {
          await unlink(oldFilePath);
        } catch (err) {
          console.log('Old file not found or already deleted');
        }
      }

      // Upload new file
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'Gr Reports', 'pdf');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const fileName = `${timestamp}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await pdfFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      pdfUrl = `/uploads/Gr Reports/pdf/${fileName}`;
    }

    // Update database
    await db.query(
      'UPDATE gr_reports SET name = ?, year = ?, pdf_url = ?, author = ? WHERE id = ?',
      [name, year, pdfUrl, author, id]
    );

    return NextResponse.json({
      success: true,
      message: 'GR Report updated successfully'
    });
  } catch (error) {
    console.error('Error updating GR report:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update GR report' },
      { status: 500 }
    );
  }
}

// DELETE - Delete GR Report
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    // Get PDF URL before deleting
    const [rows] = await db.query(
      'SELECT pdf_url FROM gr_reports WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'GR Report not found' },
        { status: 404 }
      );
    }

    // Delete PDF file
    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try {
        await unlink(filePath);
      } catch (err) {
        console.log('File not found or already deleted');
      }
    }

    // Delete from database
    await db.query('DELETE FROM gr_reports WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'GR Report deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting GR report:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete GR report' },
      { status: 500 }
    );
  }
}
