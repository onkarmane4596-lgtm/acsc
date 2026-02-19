
import pool from "@/lib/db";

export async function GET() {
  try {
    // Add updated_date if missing
    await pool.execute(`
      ALTER TABLE department 
      ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    `);
    
    // Ensure slug is not null for existing rows
    const [rows] = await pool.execute("SELECT dept_id, depart_name FROM department WHERE slug IS NULL OR slug = ''");
    const { generateSlug } = require("@/lib/slug");
    
    for (const row of rows) {
      const slug = generateSlug(row.depart_name);
      await pool.execute("UPDATE department SET slug = ? WHERE dept_id = ?", [slug, row.dept_id]);
    }

    return Response.json({ success: true, message: "Department table schema and data sanitized." });
  } catch (e) {
    console.error("MIGRATION ERROR:", e);
    return Response.json({ error: e.message }, { status: 500 });
  }
}
