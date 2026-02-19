export const runtime = "nodejs";

import pool from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        // Find department by email (user_name)
        const [departments] = await pool.query(
            "SELECT dept_id, depart_name, user_name, password FROM department WHERE user_name = ?",
            [email]
        );

        if (departments.length === 0) {
            return NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }

        const department = departments[0];

        // Verify password
        // Verify password
        let isValidPassword = await bcrypt.compare(password, department.password);

        // Fallback: Check plain text if bcrypt fails (for new plain text passwords)
        if (!isValidPassword) {
            isValidPassword = password === department.password;
        }

        if (!isValidPassword) {
            return NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }

        // Return department info (you can add session/JWT here later)
        return NextResponse.json(
            {
                message: "Login successful",
                department: {
                    dept_id: department.dept_id,
                    depart_name: department.depart_name,
                    user_name: department.user_name,
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("DEPARTMENT LOGIN API ERROR 👉", error);
        return NextResponse.json(
            { error: "Login failed" },
            { status: 500 }
        );
    }
}
