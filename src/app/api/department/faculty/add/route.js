import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
    let connection;

    try {
        const formData = await request.formData();
        const dept_id = formData.get('dept_id');
        const name = formData.get('name');
        const designation = formData.get('designation');
        const qualification = formData.get('qualification');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const image = formData.get('image');

        if (!dept_id || !name || !designation) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        connection = await pool.getConnection();

        // Handle image upload if provided
        let imagePath = null;
        if (image && image.size > 0) {
            const fs = require('fs').promises;
            const path = require('path');
            const uploadDir = path.join(process.cwd(), 'public', 'uploads');
            await fs.mkdir(uploadDir, { recursive: true });

            const fileName = `faculty_${Date.now()}_${image.name}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await image.arrayBuffer());
            await fs.writeFile(filePath, buffer);
            imagePath = `/uploads/${fileName}`;
        }

        // Get next display_order
        const [orderResult] = await connection.execute(
            'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM dept_faculty WHERE dept_id = ?',
            [dept_id]
        );
        const displayOrder = orderResult[0].next_order;

        await connection.execute(
            `INSERT INTO dept_faculty (dept_id, name, designation, qualification, email, phone, image_path, display_order) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [dept_id, name, designation, qualification, email, phone, imagePath, displayOrder]
        );

        return NextResponse.json({ success: true, message: 'Faculty added successfully' });
    } catch (error) {
        console.error('Error adding faculty:', error);
        return NextResponse.json({ error: 'Failed to add faculty' }, { status: 500 });
    } finally {
        if (connection) connection.release();
    }
}
