import { NextResponse } from 'next/server';
import db from "@/lib/db";
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

import { unstable_cache } from "next/cache";

const getCachedActivities = unstable_cache(
  async () => {
    try {
      const [rows] = await db.query('SELECT * FROM activities ORDER BY activity_date DESC');
      return rows;
    } catch (error) {
      console.error("Database Error:", error);
      throw error;
    }
  },
  ["activities-cache"],
  { revalidate: 60, tags: ["activities"] }
);

// GET - Fetch all activities
export async function GET() {
  try {
    const rows = await getCachedActivities();
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch activities' }, { status: 500 });
  }
}

// POST - Create new activity
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const year = formData.get('year');
    const activity_type = formData.get('activity_type');
    const activity_date = formData.get('activity_date');
    const photo = formData.get('photo');
    const author = formData.get('author') || "Admin";

    if (!name || !year || !activity_type || !activity_date || !photo) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    // Create upload directory: uploads/activity/img
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'activity', 'img');
    await mkdir(uploadDir, { recursive: true });

    // Generate unique filename
    const timestamp = Date.now();
    const ext = path.extname(photo.name) || '.jpg';
    const fileName = `${timestamp}_${name.replace(/\s+/g, '_').toLowerCase().substring(0, 20)}${ext}`;
    const filePath = path.join(uploadDir, fileName);

    // Save Photo
    const bytes = await photo.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    const photoUrl = `/uploads/activity/img/${fileName}`;

    const [result] = await db.query(
      'INSERT INTO activities (name, year, activity_type, photo_url, activity_date, author) VALUES (?, ?, ?, ?, ?, ?)',
      [name, year, activity_type, photoUrl, activity_date, author]
    );

    return NextResponse.json({
      success: true,
      message: 'Activity added successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error adding activity:', error);
    return NextResponse.json({ success: false, error: 'Failed to add activity' }, { status: 500 });
  }
}
