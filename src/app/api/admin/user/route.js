import { NextResponse } from 'next/server';
import db from "@/lib/db";
import bcrypt from "bcryptjs";

// GET - Fetch all users
export async function GET() {
  try {
    const [rows] = await db.query('SELECT id, name, phone, email, dept_name, role, permissions, created_at FROM admin_users ORDER BY id DESC');
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch users' }, { status: 500 });
  }
}

// POST - Create new user
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, dept_name, email, password, permissions, role } = body;
    const userRole = role || 'staff';

    if (!name || !email || !password) {
      return NextResponse.json({ success: false, error: 'Name, Email and Password are required' }, { status: 400 });
    }

    // Check if email already exists
    const [existing] = await db.query('SELECT id FROM admin_users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return NextResponse.json({ success: false, error: 'Email already registered' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO admin_users (name, phone, dept_name, email, password, permissions, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone, dept_name, email, hashedPassword, JSON.stringify(permissions), userRole]
    );

    return NextResponse.json({
      success: true,
      message: 'User created successfully',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ success: false, error: 'Failed to create user' }, { status: 500 });
  }
}
