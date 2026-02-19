import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const student_name = formData.get('student_name');
    const guide_name = formData.get('guide_name');
    const topic = formData.get('topic');
    const registration_date = formData.get('registration_date');
    const status = formData.get('status');

    if (!dept_id || !student_name || !guide_name || !topic || !registration_date || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();


    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_phd_candidates WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_phd_candidates (dept_id, student_name, guide_name, topic, registration_date, status, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [dept_id, student_name, guide_name, topic, registration_date, status, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
