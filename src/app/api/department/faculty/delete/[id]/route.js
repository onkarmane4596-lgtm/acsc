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

        // Get faculty details for file cleanup
        const [faculty] = await connection.execute(
            'SELECT * FROM dept_faculty WHERE id = ? AND dept_id = ?',
            [id, dept_id]
        );

        if (faculty.length === 0) {
            return NextResponse.json({ error: 'Faculty not found or access denied' }, { status: 404 });
        }

        // Delete image file if exists
        if (faculty[0].image_path) {
            const fs = require('fs').promises;
            const path = require('path');
            const filePath = path.join(process.cwd(), 'public', faculty[0].image_path);
            try {
                await fs.unlink(filePath);
            } catch (err) {
                console.log('Image file not found or already deleted');
            }
        }

        await connection.execute(
            'DELETE FROM dept_faculty WHERE id = ? AND dept_id = ?',
            [id, dept_id]
        );

        return NextResponse.json({ success: true, message: 'Faculty deleted successfully' });
    } catch (error) {
        console.error('Error deleting faculty:', error);
        return NextResponse.json({ error: 'Failed to delete faculty' }, { status: 500 });
    } finally {
        if (connection) connection.release();
    }
}
