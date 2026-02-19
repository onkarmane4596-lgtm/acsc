import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;

  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const student_name = formData.get('student_name');
    const company_name = formData.get('company_name');
    const packageAmount = formData.get('package');
    const year = formData.get('year');

    if (!dept_id || !student_name || !company_name || !packageAmount || !year) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Handle file upload
    const file = formData.get('image');
    let filePath = null;
    if (file && file.size > 0) {
      const fs = require('fs').promises;
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });

      const fileName = `placed_students_${Date.now()}_${file.name}`;
      const fullPath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(fullPath, buffer);
      filePath = `/uploads/${fileName}`;
    }

    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_placed_students WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_placed_students (dept_id, student_name, company_name, package, year, image_path, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [dept_id, student_name, company_name, packageAmount, year, filePath, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
