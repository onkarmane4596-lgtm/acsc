import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request) {
    let connection;

    try {
        const { searchParams } = new URL(request.url);
        const dept_id = searchParams.get('dept_id');

        if (!dept_id) {
            return NextResponse.json({ error: 'dept_id is required' }, { status: 400 });
        }

        connection = await pool.getConnection();

        const [rows] = await connection.execute(
            'SELECT * FROM dept_faculty WHERE dept_id = ? ORDER BY display_order ASC',
            [dept_id]
        );

        return NextResponse.json(rows);
    } catch (error) {
        console.error('Error fetching faculty:', error);
        return NextResponse.json({ error: 'Failed to fetch faculty' }, { status: 500 });
    } finally {
        if (connection) connection.release();
    }
}
