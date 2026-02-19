import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const course_name = formData.get('course_name');
    const duration = formData.get('duration');
    const description = formData.get('description');

    if (!dept_id || !course_name || !duration || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Handle file upload
    const file = formData.get('syllabus_pdf');
    let filePath = null;
    if (file && file.size > 0) {
      const fs = require('fs').promises;
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });
      
      const fileName = `skill_course_${Date.now()}_${file.name}`;
      const fullPath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(fullPath, buffer);
      filePath = `/uploads/${fileName}`;
    }

    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_skill_courses WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_skill_courses (dept_id, course_name, duration, description, syllabus_pdf_path, display_order) VALUES (?, ?, ?, ?, ?, ?)`,
      [dept_id, course_name, duration, description, filePath, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
