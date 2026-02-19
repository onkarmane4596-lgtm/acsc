import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function DELETE(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const dept_id = searchParams.get('dept_id');

    if (!dept_id) {
      return NextResponse.json({ error: 'dept_id is required' }, { status: 400 });
    }

    connection = await pool.getConnection();

    const [result] = await connection.execute(
      'DELETE FROM dept_workshops_conferences WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Not found or access denied' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    console.error('Error deleting:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
