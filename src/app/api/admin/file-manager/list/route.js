import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const currentPath = searchParams.get("path") || "";

        // Prevent directory traversal
        if (currentPath.includes("..")) {
            return NextResponse.json({ success: false, message: "Invalid path" }, { status: 400 });
        }

        const publicDir = path.join(process.cwd(), "public");
        const fullPath = path.join(publicDir, currentPath);

        if (!fs.existsSync(fullPath)) {
            return NextResponse.json({ success: false, message: "Directory not found" }, { status: 404 });
        }

        const items = fs.readdirSync(fullPath, { withFileTypes: true });

        const files = items.map((item) => {
            let size = 0;
            if (!item.isDirectory()) {
                try {
                    const stats = fs.statSync(path.join(fullPath, item.name));
                    size = stats.size;
                } catch (e) {
                    console.error("Error getting file stats", e);
                }
            }

            return {
                name: item.name,
                isDir: item.isDirectory(),
                size: size,
                url: path.posix.join("/", currentPath, item.name), // URL for frontend
                path: path.posix.join(currentPath, item.name) // Relative path
            };
        });

        // innovative sorting: Folders first, then files
        files.sort((a, b) => {
            if (a.isDir === b.isDir) {
                return a.name.localeCompare(b.name);
            }
            return a.isDir ? -1 : 1;
        });

        return NextResponse.json({ success: true, data: files });

    } catch (error) {
        console.error("File Manager List Error:", error);
        return NextResponse.json({ success: false, message: "Failed to list files" }, { status: 500 });
    }
}
