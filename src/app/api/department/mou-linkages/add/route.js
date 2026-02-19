import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const organization_name = formData.get('organization_name');
    const mou_type = formData.get('mou_type');
    const signing_date = formData.get('signing_date');
    const validity_period = formData.get('validity_period');

    if (!dept_id || !organization_name || !mou_type || !signing_date || !validity_period) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Handle file upload
    const file = formData.get('document_pdf');
    let filePath = null;
    if (file && file.size > 0) {
      const fs = require('fs').promises;
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });
      
      const fileName = `mou_linkages_${Date.now()}_${file.name}`;
      const fullPath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(fullPath, buffer);
      filePath = `/uploads/${fileName}`;
    }

    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_mou_linkages WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_mou_linkages (dept_id, organization_name, mou_type, signing_date, validity_period, document_pdf_path, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [dept_id, organization_name, mou_type, signing_date, validity_period, filePath, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
