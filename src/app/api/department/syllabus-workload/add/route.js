import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const program = formData.get('program');
    const semester = formData.get('semester');

    if (!dept_id || !program || !semester) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();


    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_syllabus WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_syllabus (dept_id, program, semester, display_order) VALUES (?, ?, ?, ?)`,
      [dept_id, program, semester, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
