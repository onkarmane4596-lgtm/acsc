import { NextResponse } from "next/server";
import pool from "@/lib/db";

import { unstable_cache } from "next/cache";

const getDepartmentData = unstable_cache(
    async (dept_id) => {
        // Fetch all department-related data in parallel
        const [
            [deptInfo],
            [faculty],
            [aboutText],
            [aboutImages],
            [staffAchievements],
            [studentAchievements],
            [researchPublications],
            [researchAdvisory],
            [photoGallery],
            [placedStudents],
            [placementEducation],
            [extensionActivities],
            [studentCentricActivities],
            [workshops],
            [academicCalendar],
            [diplomaCourses],
            [mouLinkages],
            [industrialAdvisory],
            [phdCandidates],
            [skillCourses],
            [syllabusWorkload]
        ] = await Promise.all([
            // Department Info
            pool.query("SELECT * FROM department WHERE dept_id = ?", [dept_id]),

            // Faculty
            pool.query("SELECT * FROM dept_faculty WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // About Text
            pool.query("SELECT * FROM dept_about_text WHERE dept_id = ? ORDER BY id ASC", [dept_id]),

            // About Images
            pool.query("SELECT * FROM dept_about_images WHERE dept_id = ? ORDER BY id ASC", [dept_id]),

            // Achievements - Staff
            pool.query("SELECT * FROM dept_achievements_staff WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Achievements - Student
            pool.query("SELECT * FROM dept_achievements_student WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Research Publications
            pool.query("SELECT * FROM dept_research_publications WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Research Advisory
            pool.query("SELECT * FROM dept_research_advisory WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Photo Gallery
            pool.query("SELECT * FROM dept_photo_gallery WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Placed Students
            pool.query("SELECT * FROM dept_placed_students WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Placement Education
            pool.query("SELECT * FROM dept_placement_data WHERE dept_id = ? ORDER BY academic_year DESC", [dept_id]),

            // Extension Activities
            pool.query("SELECT * FROM dept_extension_activities WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Student Centric Activities
            pool.query("SELECT * FROM dept_student_activities WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Workshops
            pool.query("SELECT * FROM dept_workshops_conferences WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // Academic Calendar
            pool.query("SELECT * FROM dept_academic_calendar WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // Diploma Courses
            pool.query("SELECT * FROM dept_diploma_courses WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // MOU Linkages
            pool.query("SELECT * FROM dept_mou_linkages WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // Industrial Advisory
            pool.query("SELECT * FROM dept_industrial_advisory WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // PhD Candidates
            pool.query("SELECT * FROM dept_phd_candidates WHERE dept_id = ? ORDER BY id DESC", [dept_id]),

            // Skill Courses
            pool.query("SELECT * FROM dept_skill_courses WHERE dept_id = ? ORDER BY display_order ASC", [dept_id]),

            // Syllabus Workload
            pool.query("SELECT * FROM dept_syllabus WHERE dept_id = ? ORDER BY display_order ASC", [dept_id])
        ]);

        return {
            info: deptInfo[0] || null,
            faculty: faculty || [],
            about: {
                text: aboutText || [],
                images: aboutImages || []
            },
            achievements: {
                staff: staffAchievements || [],
                student: studentAchievements || []
            },
            research: {
                publications: researchPublications || [],
                advisory: researchAdvisory || []
            },
            gallery: photoGallery || [],
            placement: {
                students: placedStudents || [],
                education: placementEducation || []
            },
            activities: {
                extension: extensionActivities || [],
                studentCentric: studentCentricActivities || []
            },
            academic: {
                workshops: workshops || [],
                calendar: academicCalendar || [],
                diploma: diplomaCourses || [],
                skillCourses: skillCourses || [],
                syllabusWorkload: syllabusWorkload || []
            },
            partnerships: {
                mou: mouLinkages || [],
                industrial: industrialAdvisory || []
            },
            phd: phdCandidates || []
        };
    },
    ["dept-view-data"],
    { revalidate: 60, tags: ["department"] } // tag could be dynamic but static tag is easier to invalidate all
);

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const dept_id = searchParams.get('dept_id');

    if (!dept_id) {
        return NextResponse.json({ error: "dept_id is required" }, { status: 400 });
    }

    try {
        const departmentData = await getDepartmentData(dept_id);
        return NextResponse.json(departmentData);
    } catch (error) {
        console.error("Error fetching department data:", error);
        return NextResponse.json(
            { error: "Failed to fetch department data", details: error.message },
            { status: 500 }
        );
    }
}
