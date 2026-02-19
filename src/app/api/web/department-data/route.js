import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const dept_id = searchParams.get("dept_id");
    const section = searchParams.get("section");

    if (!dept_id) {
        return NextResponse.json({ error: "Department ID is required" }, { status: 400 });
    }

    try {
        let data = [];

        switch (section) {
            case "info":
                const [info] = await pool.query("SELECT * FROM department WHERE dept_id = ?", [dept_id]);
                return NextResponse.json(info[0] || null);

            case "about":
                const [text] = await pool.query("SELECT * FROM dept_about_text WHERE dept_id = ? ORDER BY id ASC", [dept_id]);
                const [images] = await pool.query("SELECT * FROM dept_about_images WHERE dept_id = ? ORDER BY id ASC", [dept_id]);
                // Frontend expects 'placedStudents' in 'about' to show featured students. 
                // We fetch top 6 placed students.
                // We create aliases to match EXACTLY what the frontend expects in 'about' section vs 'placed_students_details'
                // In 'about' section (line 161), it uses: student.photo_url, student.student_name, student.designation, student.package
                // In table 'dept_placed_students' we have: student_name, company_name, package, year, image_path. 
                // We map company_name -> designation.
                const [placed] = await pool.query("SELECT student_name, company_name as designation, package, year as academic_year, image_path as photo_url FROM dept_placed_students WHERE dept_id = ? ORDER BY display_order ASC LIMIT 6", [dept_id]);

                return NextResponse.json({
                    text: text || [],
                    images: images || [],
                    placedStudents: placed || []
                });

            case "faculty":
                // Frontend expects: photo, name, designation, education, resume
                // 'resume_path' column does not exist in table, returning NULL
                const [fac] = await pool.query("SELECT id, name, designation, qualification as education, image_path as photo, NULL as resume, email FROM dept_faculty WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(fac || []);

            case "research_advisory":
                // Frontend: name, organization, designation
                const [adv] = await pool.query("SELECT * FROM dept_research_advisory WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(adv || []);

            case "industrial_advisory":
                // Frontend: name, organization, designation
                const [indAdv] = await pool.query("SELECT * FROM dept_industrial_advisory WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(indAdv || []);

            case "phd":
                // Frontend: candidate_name, guide_name, status, topic
                const [phd] = await pool.query("SELECT id, student_name as candidate_name, guide_name, topic, status FROM dept_phd_candidates WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(phd || []);

            case "research_projects":
                // Frontend: title, journal, authors, year, link_value
                const [pubs] = await pool.query("SELECT id, title, journal, authors, year, COALESCE(pdf_path, link_url) as link_value FROM dept_research_publications WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(pubs || []);

            case "achievements":
                // Frontend expects { staff: [], student: [] }
                // Fixed: 'description' column does not exist, using 'read_more_value' directly if needed, or NULL.
                // Actually, read_more_value holds the link/text.
                const [staffAch] = await pool.query("SELECT *, read_more_value, display_order FROM dept_achievements_staff WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                const [studentAch] = await pool.query("SELECT *, read_more_value, display_order FROM dept_achievements_student WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json({
                    staff: staffAch || [],
                    student: studentAch || []
                });

            case "gallery":
                // Frontend: image_path, title, description (caption)
                const [gallery] = await pool.query("SELECT id, image_path, description as caption, description as title FROM dept_photo_gallery WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(gallery || []);

            case "syllabus":
                // Frontend: program_type, year, file_url
                // Using aliases for missing columns to prevent errors
                const [syl] = await pool.query("SELECT id, program as program_type, semester as year, NULL as file_url FROM dept_syllabus WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(syl || []);

            case "calendar":
                // Frontend: year, academic_calendar_url, time_table_url
                // Fixed: 'calendar_pdf_path' column does not exist, returning NULL
                const [cal] = await pool.query("SELECT id, academic_year as year, NULL as academic_calendar_url, NULL as time_table_url FROM dept_academic_calendar WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(cal || []);

            case "workshops":
                // Frontend: topic, guest_name, event_date, pdf_url
                // Assuming 'images' column exists from add route inspection.
                const [work] = await pool.query("SELECT id, title as topic, 'Guest' as guest_name, event_date, images as pdf_url, description FROM dept_workshops_conferences WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(work || []);

            case "student_activities":
                // Frontend: activity_name, date_duration, participants_count, pdf_url
                const [studAct] = await pool.query("SELECT id, activity_name, activity_date as date_duration, 'N/A' as participants_count, images as pdf_url FROM dept_student_activities WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(studAct || []);

            case "extension":
                // Frontend: activity_name, activity_type, academic_year, pdf_url
                const [ext] = await pool.query("SELECT id, activity_name, impact as activity_type, activity_date as academic_year, images as pdf_url FROM dept_extension_activities WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(ext || []);

            case "mou":
                // Frontend: activity_name, activity_type, academic_year, pdf_url
                // Fixed: 'document_pdf_path' column does not exist, returning NULL
                const [mou] = await pool.query("SELECT id, organization_name as activity_name, mou_type as activity_type, signing_date as academic_year, NULL as pdf_url FROM dept_mou_linkages WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(mou || []);

            case "placement_education":
                // Frontend: academic_year, higher_education_count, placement_count
                // Fixed: 'display_order' column does not exist, ordering by academic_year DESC
                const [placeData] = await pool.query("SELECT id, academic_year, placed_count as placement_count, higher_ed_count as higher_education_count FROM dept_placement_data WHERE dept_id = ? ORDER BY academic_year DESC", [dept_id]);
                return NextResponse.json(placeData || []);

            case "placed_students_details":
                // Frontend: student_name, designation, package, academic_year, photo_url
                const [placedDet] = await pool.query("SELECT id, student_name, company_name as designation, package, year as academic_year, image_path as photo_url FROM dept_placed_students WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]);
                return NextResponse.json(placedDet || []);

            default:
                // Return empty array for unknown sections to prevent crash
                return NextResponse.json([]);
        }

    } catch (error) {
        console.error("Department Web API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
