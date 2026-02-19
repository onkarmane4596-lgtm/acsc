import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const {
            academic_year,
            full_name,
            address,
            mobile,
            occupation,
            designation,
            year_of_passing,
            department,
            q1_curriculum_design,
            q2_global_competence,
            q3_employability,
            q4_syllabus_revision,
            q5_knowledge_base,
            q6_entrepreneurship,
            q7_implementation_plans,
            q8_regional_needs,
            q9_content_depth,
            q10_overall_opinion,
            suggestions,
        } = body;

        // Basic validation
        if (!full_name || !mobile || !department || !year_of_passing || !academic_year) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const [result] = await pool.query(
            `INSERT INTO feedback_alumni 
      (academic_year, full_name, address, mobile, occupation, designation, year_of_passing, department,
       q1_curriculum_design, q2_global_competence, q3_employability, 
       q4_syllabus_revision, q5_knowledge_base, q6_entrepreneurship, 
       q7_implementation_plans, q8_regional_needs, q9_content_depth, 
       q10_overall_opinion, suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                academic_year,
                full_name,
                address,
                mobile,
                occupation,
                designation,
                year_of_passing,
                department,
                q1_curriculum_design,
                q2_global_competence,
                q3_employability,
                q4_syllabus_revision,
                q5_knowledge_base,
                q6_entrepreneurship,
                q7_implementation_plans,
                q8_regional_needs,
                q9_content_depth,
                q10_overall_opinion,
                suggestions || null
            ]
        );

        return NextResponse.json(
            { id: result.insertId, message: "Feedback submitted successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error submitting feedback:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
