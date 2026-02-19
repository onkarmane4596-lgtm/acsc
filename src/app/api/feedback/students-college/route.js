import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const {
            academic_year,
            email,
            student_name,
            contact_no,
            address,
            class_name,
            prn_number,
            department,
            q1_office_staff,
            q2_library_staff,
            q3_online_resources,
            q4_internet_facility,
            q5_prescribed_books,
            q6_results_display,
            q7_common_rooms,
            q8_toilets_clean,
            q9_classrooms_clean,
            q10_green_campus,
            q11_drinking_water,
            q12_disabled_access,
            q13_placement_cell,
            q14_grievance_cell,
            q15_computer_lab,
            suggestions,
        } = body;

        // Basic validation
        if (!student_name || !email || !contact_no || !address || !class_name || !academic_year) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const [result] = await pool.query(
            `INSERT INTO feedback_students_college 
      (academic_year, email, student_name, contact_no, address, class_name, prn_number, department,
       q1_office_staff, q2_library_staff, q3_online_resources, q4_internet_facility, 
       q5_prescribed_books, q6_results_display, q7_common_rooms, q8_toilets_clean, 
       q9_classrooms_clean, q10_green_campus, q11_drinking_water, q12_disabled_access, 
       q13_placement_cell, q14_grievance_cell, q15_computer_lab, suggestions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                academic_year,
                email,
                student_name,
                contact_no,
                address,
                class_name,
                prn_number || null,
                department || null,
                q1_office_staff,
                q2_library_staff,
                q3_online_resources,
                q4_internet_facility,
                q5_prescribed_books,
                q6_results_display,
                q7_common_rooms,
                q8_toilets_clean,
                q9_classrooms_clean,
                q10_green_campus,
                q11_drinking_water,
                q12_disabled_access,
                q13_placement_cell,
                q14_grievance_cell,
                q15_computer_lab,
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
