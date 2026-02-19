import { NextResponse } from 'next/server';
import pool from '@/lib/db';

import { unstable_cache } from "next/cache";

const getCachedDepartments = unstable_cache(
    async () => {
        try {
            const [departments] = await pool.query(
                'SELECT dept_id, depart_name, dept_type FROM department ORDER BY dept_type, depart_name ASC'
            );
            return departments;
        } catch (error) {
            console.error("Database Error:", error);
            throw error;
        }
    },
    ["departments-list-cache"],
    { revalidate: 60, tags: ["departments"] }
);

export async function GET() {
    try {
        // Fetch all departments
        const departments = await getCachedDepartments();

        return NextResponse.json({ departments });
    } catch (error) {
        console.error('Error fetching departments:', error);
        return NextResponse.json({ error: 'Failed to fetch departments', details: error.message }, { status: 500 });
    }
}
