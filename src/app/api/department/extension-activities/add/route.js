import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const activity_name = formData.get('activity_name');
    const activity_date = formData.get('activity_date');
    const description = formData.get('description');
    const impact = formData.get('impact');
    const images = formData.get('images');

    if (!dept_id || !activity_name || !activity_date || !description || !impact) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();


    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_extension_activities WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      `INSERT INTO dept_extension_activities (dept_id, activity_name, activity_date, description, impact, images, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [dept_id, activity_name, activity_date, description, impact, images, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
