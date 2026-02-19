import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const {
            academic_year,
            full_name,
            email,
            mobile,
            department,
            designation,
            subject,
            experience_years,
            q1_theory_application_balance,
            q2_course_outcomes_understood,
            q3_objectives_defined,
            q4_employment_orientation,
            q5_cross_cutting_issues,
            q6_increased_interest,
            q7_research_possibilities,
            q8_global_competency_ict,
            q9_needs_of_society,
            q10_academic_flexibility,
            q11_admin_friendly,
            q12_library_books,
            q13_conducive_environment,
            q14_skill_upgrade_opps,
            q15_ict_facilities,
            suggestions,
        } = body;

        // Basic validation
        if (!full_name || !email || !mobile || !department || !academic_year || !subject) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const [result] = await pool.query(
            `INSERT INTO feedback_teachers 
      (academic_year, full_name, email, mobile, department, designation, subject, experience_years,
       q1_theory_application_balance, q2_course_outcomes_understood, q3_objectives_defined, 
       q4_employment_orientation, q5_cross_cutting_issues, q6_increased_interest, 
       q7_research_possibilities, q8_global_competency_ict, q9_needs_of_society, 
       q10_academic_flexibility, q11_admin_friendly, q12_library_books, 
       q13_conducive_environment, q14_skill_upgrade_opps, q15_ict_facilities, 
       suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                academic_year,
                full_name,
                email,
                mobile,
                department,
                designation || null,
                subject,
                experience_years || null,
                q1_theory_application_balance,
                q2_course_outcomes_understood,
                q3_objectives_defined,
                q4_employment_orientation,
                q5_cross_cutting_issues,
                q6_increased_interest,
                q7_research_possibilities,
                q8_global_competency_ict,
                q9_needs_of_society,
                q10_academic_flexibility,
                q11_admin_friendly,
                q12_library_books,
                q13_conducive_environment,
                q14_skill_upgrade_opps,
                q15_ict_facilities,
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
