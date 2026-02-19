import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const itemPath = searchParams.get("path");

        if (!itemPath) {
            return NextResponse.json({ success: false, message: "Path is required" }, { status: 400 });
        }

        // Prevent traversal
        if (itemPath.includes("..")) {
            return NextResponse.json({ success: false, message: "Invalid path" }, { status: 400 });
        }

        const publicDir = path.join(process.cwd(), "public");
        const fullPath = path.join(publicDir, itemPath);

        if (!fs.existsSync(fullPath)) {
            return NextResponse.json({ success: false, message: "Item not found" }, { status: 404 });
        }

        const stats = fs.statSync(fullPath);

        if (stats.isDirectory()) {
            fs.rmdirSync(fullPath, { recursive: true });
        } else {
            fs.unlinkSync(fullPath);
        }

        return NextResponse.json({ success: true, message: "Deleted successfully" });

    } catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json({ success: false, message: "Failed to delete item" }, { status: 500 });
    }
}
