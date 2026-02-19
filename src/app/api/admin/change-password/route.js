import { NextResponse } from "next/server";
import db from "@/lib/db";
import bcrypt from "bcryptjs";
import { getSession } from "@/lib/auth";

export async function POST(req) {
    try {
        const session = await getSession();
        if (!session || !session.user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { currentPassword, newPassword } = await req.json();

        if (!newPassword || newPassword.length < 6) {
            return NextResponse.json({ error: "New password must be at least 6 characters long" }, { status: 400 });
        }

        // Get user from DB to check current password
        const [rows] = await db.query("SELECT * FROM admin_users WHERE id = ?", [session.user.id]);

        if (rows.length === 0) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        const user = rows[0];

        // Verify current password if provided (highly recommended)
        if (currentPassword) {
            const isMatch = await bcrypt.compare(currentPassword, user.password);
            if (!isMatch) {
                return NextResponse.json({ error: "Incorrect current password" }, { status: 400 });
            }
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await db.query("UPDATE admin_users SET password = ? WHERE id = ?", [hashedPassword, session.user.id]);

        return NextResponse.json({ success: true, message: "Password updated successfully" });

    } catch (error) {
        console.error("Change password error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
