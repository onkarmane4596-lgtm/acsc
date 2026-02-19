import { NextResponse } from 'next/server';
import db from "@/lib/db";
import bcrypt from "bcryptjs";

// DELETE - Remove user
export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    if (!id) {
        return NextResponse.json({ success: false, error: 'User ID is required' }, { status: 400 });
    }

    const [result] = await db.query('DELETE FROM admin_users WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete user' }, { status: 500 });
  }
}

// PUT - Update user (Optional, for future edit)
// GET - Fetch user by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const [rows] = await db.query('SELECT id, name, phone, email, dept_name, role, permissions FROM admin_users WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PUT - Update user
export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { name, phone, dept_name, email, permissions, role, password } = body;

        let query = 'UPDATE admin_users SET name = ?, phone = ?, dept_name = ?, email = ?, permissions = ?, role = ?';
        let values = [name, phone, dept_name, email, JSON.stringify(permissions), role || 'staff'];

        if (password && password.trim() !== "") {
            const hashedPassword = await bcrypt.hash(password, 10);
            query += ', password = ?';
            values.push(hashedPassword);
        }

        query += ' WHERE id = ?';
        values.push(id);

        const [result] = await db.query(query, values);

        if (result.affectedRows === 0) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, message: 'User updated successfully' });
    } catch (error) {
        console.error("Error updating user:", error);
        return NextResponse.json({ success: false, error: "Failed to update user" }, { status: 500 });
    }
}
