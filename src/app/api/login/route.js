import { NextResponse } from "next/server";
import db from "@/lib/db";
import { login } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
      );
    }

    // Query database for admin user
    const [rows] = await db.execute(
      "SELECT * FROM admin_users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Successful login - Create session
    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      dept_name: user.dept_name,
      role: user.role, // Add Role to session
      permissions: user.permissions // Include permissions so Sidebar can use them
    };

    await login(sessionUser);

    return NextResponse.json(
      {
        message: "Login successful",
        user: sessionUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
