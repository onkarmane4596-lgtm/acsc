import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
    let connection;

    try {
        const { id } = params;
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

        // Verify ownership
        const [existing] = await connection.execute(
            'SELECT * FROM dept_faculty WHERE id = ? AND dept_id = ?',
            [id, dept_id]
        );

        if (existing.length === 0) {
            return NextResponse.json({ error: 'Faculty not found or access denied' }, { status: 404 });
        }

        // Handle image upload if provided
        let imagePath = existing[0].image_path;
        if (image && image.size > 0) {
            const fs = require('fs').promises;
            const path = require('path');

            // Delete old image if exists
            if (imagePath) {
                const oldPath = path.join(process.cwd(), 'public', imagePath);
                try {
                    await fs.unlink(oldPath);
                } catch (err) {
                    console.log('Old image not found or already deleted');
                }
            }

            const uploadDir = path.join(process.cwd(), 'public', 'uploads');
            await fs.mkdir(uploadDir, { recursive: true });

            const fileName = `faculty_${Date.now()}_${image.name}`;
            const filePath = path.join(uploadDir, fileName);
            const buffer = Buffer.from(await image.arrayBuffer());
            await fs.writeFile(filePath, buffer);
            imagePath = `/uploads/${fileName}`;
        }

        await connection.execute(
            `UPDATE dept_faculty 
       SET name = ?, designation = ?, qualification = ?, email = ?, phone = ?, image_path = ?
       WHERE id = ? AND dept_id = ?`,
            [name, designation, qualification, email, phone, imagePath, id, dept_id]
        );

        return NextResponse.json({ success: true, message: 'Faculty updated successfully' });
    } catch (error) {
        console.error('Error updating faculty:', error);
        return NextResponse.json({ error: 'Failed to update faculty' }, { status: 500 });
    } finally {
        if (connection) connection.release();
    }
}
