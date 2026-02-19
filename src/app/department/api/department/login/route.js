import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return Response.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const [rows] = await pool.execute(
      "SELECT id, department_name, faculty_name, email, password FROM department_users WHERE email = ?",
      [email]
    );

    if (!rows.length) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {
      return Response.json({ error: "Invalid email or password" }, { status: 401 });
    }

    return Response.json({
      success: true,
      user: {
        id: user.id,
        department_name: user.department_name,
        faculty_name: user.faculty_name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Department login error:", err);
    return Response.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
