import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        const { dept_id, currentPassword, newPassword } = await req.json();

        if (!dept_id || !currentPassword || !newPassword) {
            return Response.json({ error: "All fields are required" }, { status: 400 });
        }

        // Strong password regex: 1 upper, 1 lower, 1 digit, 1 special, min 8 chars
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return Response.json({
                error: "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."
            }, { status: 400 });
        }

        // Get user
        const [users] = await pool.execute(
            "SELECT password FROM department WHERE dept_id = ?",
            [dept_id]
        );

        if (users.length === 0) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }

        const user = users[0];

        // Verify current password (Hash OR Plain Text)
        let isValid = await bcrypt.compare(currentPassword, user.password);
        if (!isValid) {
            isValid = currentPassword === user.password;
        }

        if (!isValid) {
            return Response.json({ error: "Incorrect current password" }, { status: 400 });
        }

        // Store NEW password as PLAIN TEXT (as requested)
        // const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update database
        await pool.execute(
            "UPDATE department SET password = ? WHERE dept_id = ?",
            [newPassword, dept_id]
        );

        return Response.json({ success: true, message: "Password updated successfully" });

    } catch (error) {
        console.error("Password Update Error:", error);
        return Response.json({ error: "Server error" }, { status: 500 });
    }
}
