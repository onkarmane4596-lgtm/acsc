import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const {
            academic_year,
            employer_name,
            designation,
            organization,
            mobile,
            email,
            address,
            q1_knowledge_base,
            q2_relevant_skills,
            q3_innovative_thinking,
            q4_relevant_technology,
            q5_emphasis_on_values,
            q6_professional_ethics,
            q7_competency_level,
            q8_organizational_contribution,
            suggestions,
        } = body;

        // Basic validation
        if (!employer_name || !mobile || !organization || !email || !academic_year) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const [result] = await pool.query(
            `INSERT INTO feedback_employers 
      (academic_year, employer_name, designation, organization, mobile, email, address,
       q1_knowledge_base, q2_relevant_skills, q3_innovative_thinking, 
       q4_relevant_technology, q5_emphasis_on_values, q6_professional_ethics, 
       q7_competency_level, q8_organizational_contribution, suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                academic_year,
                employer_name,
                designation,
                organization,
                mobile,
                email,
                address,
                q1_knowledge_base,
                q2_relevant_skills,
                q3_innovative_thinking,
                q4_relevant_technology,
                q5_emphasis_on_values,
                q6_professional_ethics,
                q7_competency_level,
                q8_organizational_contribution,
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
