import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
    const organization_name = formData.get('organization_name');
    const mou_type = formData.get('mou_type');
    const signing_date = formData.get('signing_date');
    const validity_period = formData.get('validity_period');

    if (!dept_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Verify ownership
    const [existing] = await connection.execute(
      'SELECT * FROM dept_mou_linkages WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (existing.length === 0) {
      return NextResponse.json({ error: 'Not found or access denied' }, { status: 404 });
    }

    await connection.execute(
      `UPDATE dept_mou_linkages SET organization_name = ?, mou_type = ?, signing_date = ?, validity_period = ? WHERE id = ? AND dept_id = ?`,
      [organization_name, mou_type, signing_date, validity_period, id, dept_id]
    );

    return NextResponse.json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    console.error('Error updating:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
