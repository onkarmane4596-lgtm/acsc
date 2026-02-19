import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const academic_year = formData.get('academic_year');
    const total_students = formData.get('total_students');
    const placed_count = formData.get('placed_count');
    const higher_ed_count = formData.get('higher_ed_count');

    if (!dept_id || !academic_year || !total_students || !placed_count || !higher_ed_count) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();


    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_placement_data WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_placement_data (dept_id, academic_year, total_students, placed_count, higher_ed_count, display_order) VALUES (?, ?, ?, ?, ?, ?)`,
      [dept_id, academic_year, total_students, placed_count, higher_ed_count, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
