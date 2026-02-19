import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req) {
    try {
        const { folderName, parentPath } = await req.json();

        if (!folderName) {
            return NextResponse.json({ success: false, message: "Folder name is required" }, { status: 400 });
        }

        // Prevent traversal
        if ((parentPath && parentPath.includes("..")) || folderName.includes("..") || folderName.includes("/")) {
            return NextResponse.json({ success: false, message: "Invalid folder name or path" }, { status: 400 });
        }

        const publicDir = path.join(process.cwd(), "public");
        const fullPath = path.join(publicDir, parentPath || "", folderName);

        if (fs.existsSync(fullPath)) {
            return NextResponse.json({ success: false, message: "Folder already exists" }, { status: 400 });
        }

        fs.mkdirSync(fullPath);

        return NextResponse.json({ success: true, message: "Folder created successfully" });

    } catch (error) {
        console.error("Create Folder Error:", error);
        return NextResponse.json({ success: false, message: "Failed to create folder" }, { status: 500 });
    }
}
