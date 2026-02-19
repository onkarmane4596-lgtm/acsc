import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Single Record
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM aqar_supporting_docs WHERE id = ?', [id]);
    if (rows.length === 0) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database error' }, { status: 500 });
  }
}

// PUT - Update Record
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const year = formData.get('year');
    const criterion_title = formData.get('criterion_title');
    const criteria_subpoint = formData.get('criteria_subpoint');
    const metric_no = formData.get('metric_no');
    const metric_description = formData.get('metric_description');
    const pdfFile = formData.get('pdf');
    const author = formData.get('author') || "Admin";

    const [existing] = await db.query('SELECT pdf_url FROM aqar_supporting_docs WHERE id = ?', [id]);
    if (existing.length === 0) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    let pdfUrl = existing[0].pdf_url;

    if (pdfFile && pdfFile.size > 0) {
      if (existing[0].pdf_url) {
        const oldPath = path.join(process.cwd(), 'public', existing[0].pdf_url);
        try { await unlink(oldPath); } catch (e) {}
      }
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'AQAR-Support', 'pdf');
      await mkdir(uploadDir, { recursive: true });
      const fileName = `${Date.now()}_${pdfFile.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, Buffer.from(await pdfFile.arrayBuffer()));
      pdfUrl = `/uploads/AQAR-Support/pdf/${fileName}`;
    }

    await db.query(
      'UPDATE aqar_supporting_docs SET year = ?, criterion_title = ?, criteria_subpoint = ?, metric_no = ?, metric_description = ?, pdf_url = ?, author = ? WHERE id = ?',
      [year, criterion_title, criteria_subpoint, metric_no, metric_description, pdfUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Update failed' }, { status: 500 });
  }
}

// DELETE - Delete Record
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT pdf_url FROM aqar_supporting_docs WHERE id = ?', [id]);
    if (rows.length === 0) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });

    if (rows[0].pdf_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].pdf_url);
      try { await unlink(filePath); } catch (e) {}
    }

    await db.query('DELETE FROM aqar_supporting_docs WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Delete failed' }, { status: 500 });
  }
}
