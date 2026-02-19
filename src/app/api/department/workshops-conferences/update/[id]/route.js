import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const title = formData.get('title');
    const type = formData.get('type');
    const event_date = formData.get('event_date');
    const venue = formData.get('venue');
    const description = formData.get('description');
    const images = formData.get('images');

    if (!dept_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Verify ownership
    const [existing] = await connection.execute(
      'SELECT * FROM dept_workshops_conferences WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (existing.length === 0) {
      return NextResponse.json({ error: 'Not found or access denied' }, { status: 404 });
    }

    await connection.execute(
      `UPDATE dept_workshops_conferences SET title = ?, type = ?, event_date = ?, venue = ?, description = ?, images = ? WHERE id = ? AND dept_id = ?`,
      [title, type, event_date, venue, description, images, id, dept_id]
    );

    return NextResponse.json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    console.error('Error updating:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
