import DepartmentViewContent from "./DepartmentViewContent";
import pool from "@/lib/db";
import { Suspense } from "react";

export async function generateMetadata({ searchParams }) {
    const { id } = await searchParams;

    if (!id) {
        return {
            title: "Department Details | ACS College Nagthane",
            description: "View detailed information about various departments at Arts, Commerce and Science College, Nagthane.",
        };
    }

    try {
        const [dept] = await pool.query("SELECT depart_name FROM department WHERE dept_id = ?", [id]);

        if (dept && dept.length > 0) {
            return {
                title: `${dept[0].depart_name} | ACS College Nagthane`,
                description: `Explore the ${dept[0].depart_name} department at Arts, Commerce and Science College, Nagthane. Faculty, research, syllabus, and achievements.`,
            };
        }
    } catch (error) {
        console.error("Error fetching department metadata:", error);
    }

    return {
        title: "Department Details | ACS College Nagthane",
        description: "View detailed information about various departments at Arts, Commerce and Science College, Nagthane.",
    };
}

export default function Page() {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading Department...</div>}>
            <DepartmentViewContent />
        </Suspense>
    );
}
