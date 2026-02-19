import { cookies } from "next/headers";
import crypto from "crypto";

const SECRET_KEY = "my-secret-key-change-me-in-production"; // Keep this simple for now

function sign(payload) {
    const data = JSON.stringify(payload);
    const hmac = crypto.createHmac("sha256", SECRET_KEY);
    hmac.update(data);
    const signature = hmac.digest("hex");
    return `${Buffer.from(data).toString("base64")}.${signature}`;
}

function verify(token) {
    if (!token) return null;
    const parts = token.split(".");
    if (parts.length !== 2) return null;

    const [dataB64, signature] = parts;
    const data = Buffer.from(dataB64, "base64").toString("utf8");

    const hmac = crypto.createHmac("sha256", SECRET_KEY);
    hmac.update(data);
    const expectedSignature = hmac.digest("hex");

    if (signature !== expectedSignature) return null;

    try {
        return JSON.parse(data);
    } catch (error) {
        return null;
    }
}

export async function login(user) {
    // Create a session object with user data
    // We can add expiration time to the payload if needed, 
    // but for now we rely on cookie expiration
    const token = sign(user);

    const cookieStore = await cookies();
    cookieStore.set("session", token, {
        httpOnly: true,
        path: "/",
        maxAge: 40 * 60, // 40 minutes (30 mins session + buffer for warning)
        sameSite: "strict",
        // secure: process.env.NODE_ENV === "production", // Uncomment in production
    });
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("session");
}

export async function getSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;

    if (!token) return null;

    const user = verify(token);
    if (!user) return null;

    return { user };
}
