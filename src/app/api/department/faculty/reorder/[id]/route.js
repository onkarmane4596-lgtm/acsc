import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
    let connection;

    try {
        const { id } = params;
        const { dept_id, direction } = await request.json();

        if (!dept_id || !direction) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        connection = await pool.getConnection();
        await connection.beginTransaction();

        // Get current item
        const [current] = await connection.execute(
            'SELECT * FROM dept_faculty WHERE id = ? AND dept_id = ?',
            [id, dept_id]
        );

        if (current.length === 0) {
            await connection.rollback();
            return NextResponse.json({ error: 'Faculty not found' }, { status: 404 });
        }

        const currentOrder = current[0].display_order;

        // Get swap target
        const operator = direction === 'up' ? '<' : '>';
        const orderDirection = direction === 'up' ? 'DESC' : 'ASC';

        const [target] = await connection.execute(
            `SELECT * FROM dept_faculty 
       WHERE dept_id = ? AND display_order ${operator} ? 
       ORDER BY display_order ${orderDirection} LIMIT 1`,
            [dept_id, currentOrder]
        );

        if (target.length === 0) {
            await connection.rollback();
            return NextResponse.json({ error: 'Cannot move in that direction' }, { status: 400 });
        }

        const targetOrder = target[0].display_order;

        // Swap display_order
        await connection.execute(
            'UPDATE dept_faculty SET display_order = ? WHERE id = ?',
            [targetOrder, id]
        );

        await connection.execute(
            'UPDATE dept_faculty SET display_order = ? WHERE id = ?',
            [currentOrder, target[0].id]
        );

        await connection.commit();
        return NextResponse.json({ success: true, message: 'Order updated successfully' });
    } catch (error) {
        if (connection) await connection.rollback();
        console.error('Error reordering faculty:', error);
        return NextResponse.json({ error: 'Failed to reorder faculty' }, { status: 500 });
    } finally {
        if (connection) connection.release();
    }
}
