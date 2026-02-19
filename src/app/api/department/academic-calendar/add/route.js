import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const academic_year = formData.get('academic_year');
    const description = formData.get('description');

    if (!dept_id || !academic_year || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Handle file upload
    const file = formData.get('calendar_pdf');
    let filePath = null;
    if (file && file.size > 0) {
      const fs = require('fs').promises;
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });
      
      const fileName = `academic_calendar_${Date.now()}_${file.name}`;
      const fullPath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(fullPath, buffer);
      filePath = `/uploads/${fileName}`;
    }

    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_academic_calendar WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_academic_calendar (dept_id, academic_year, description, calendar_pdf_path, display_order) VALUES (?, ?, ?, ?, ?)`,
      [dept_id, academic_year, description, filePath, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
