import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const {
            email,
            student_name,
            mobile,
            address,
            class_name,
            prn_number,
            department,
            academic_year,
            q1_syllabus_completion,
            q2_employment_usefulness,
            q3_personality_development,
            q4_global_competency,
            q5_social_responsibility,
            q6_gender_equity,
            q7_elective_flexibility,
            q8_higher_studies,
            q9_action_plans,
            q10_regional_needs,
            suggestions,
        } = body;

        // Basic validation
        if (!student_name || !email || !mobile || !address || !class_name || !academic_year) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const [result] = await pool.query(
            `INSERT INTO feedback_student_curriculum 
      (email, student_name, mobile, address, class_name, prn_number, department, academic_year, 
       q1_syllabus_completion, q2_employment_usefulness, q3_personality_development, 
       q4_global_competency, q5_social_responsibility, q6_gender_equity, 
       q7_elective_flexibility, q8_higher_studies, q9_action_plans, 
       q10_regional_needs, suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                email,
                student_name,
                mobile,
                address,
                class_name,
                prn_number,
                department || null,
                academic_year,
                q1_syllabus_completion,
                q2_employment_usefulness,
                q3_personality_development,
                q4_global_competency,
                q5_social_responsibility,
                q6_gender_equity,
                q7_elective_flexibility,
                q8_higher_studies,
                q9_action_plans,
                q10_regional_needs,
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
