import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { unlink, writeFile, mkdir } from 'fs/promises';
import path from 'path';

// GET - Fetch single activity
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT * FROM activities WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Activity not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch activity' }, { status: 500 });
  }
}

// PUT - Update activity
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const activity_type = formData.get('activity_type');
    const activity_date = formData.get('activity_date');
    const photo = formData.get('photo');
    const author = formData.get('author') || "Admin";

    // Get existing record
    const [existing] = await db.query('SELECT photo_url FROM activities WHERE id = ?', [id]);
    if (existing.length === 0) {
      return NextResponse.json({ success: false, error: 'Activity not found' }, { status: 404 });
    }

    let photoUrl = existing[0].photo_url;

    if (photo && photo.size > 0) {
      // Delete old photo
      if (existing[0].photo_url) {
        const oldPath = path.join(process.cwd(), 'public', existing[0].photo_url);
        try { await unlink(oldPath); } catch (err) { console.log('Old file cleanup skipped'); }
      }

      // Save new photo
      const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'activity', 'img');
      await mkdir(uploadDir, { recursive: true });

      const timestamp = Date.now();
      const ext = path.extname(photo.name) || '.jpg';
      const fileName = `${timestamp}_${name.replace(/\s+/g, '_').toLowerCase().substring(0, 20)}${ext}`;
      const filePath = path.join(uploadDir, fileName);

      const bytes = await photo.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await writeFile(filePath, buffer);

      photoUrl = `/uploads/activity/img/${fileName}`;
    }

    await db.query(
      'UPDATE activities SET name = ?, year = ?, activity_type = ?, activity_date = ?, photo_url = ?, author = ? WHERE id = ?',
      [name, year, activity_type, activity_date, photoUrl, author, id]
    );

    return NextResponse.json({ success: true, message: 'Activity updated successfully' });
  } catch (error) {
    console.error('Error updating activity:', error);
    return NextResponse.json({ success: false, error: 'Failed to update activity' }, { status: 500 });
  }
}

// DELETE - Delete activity
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const [rows] = await db.query('SELECT photo_url FROM activities WHERE id = ?', [id]);
    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'Activity not found' }, { status: 404 });
    }

    // Delete photo
    if (rows[0].photo_url) {
      const filePath = path.join(process.cwd(), 'public', rows[0].photo_url);
      try { await unlink(filePath); } catch (err) { console.log('File cleanup skipped'); }
    }

    await db.query('DELETE FROM activities WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Activity deleted successfully' });
  } catch (error) {
    console.error('Error deleting activity:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete activity' }, { status: 500 });
  }
}
