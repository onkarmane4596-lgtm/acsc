import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { login } from "@/lib/auth";

export async function POST(req) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return Response.json({ error: "Email and password are required" }, { status: 400 });
  }

  try {
    const [rows] = await pool.execute(
      "SELECT * FROM admin_users WHERE email = ?",
      [email]
    );

    if (!rows.length) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Create session
    // Only store minimal info needed, avoid storing password
    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      dept_name: user.dept_name,
      permissions: user.permissions
    };

    await login(sessionUser);

    return Response.json({ success: true, user: sessionUser });
  } catch (error) {
    console.error("Login error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
