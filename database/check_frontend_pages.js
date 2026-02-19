// Script to check and update frontend pages to use department APIs
const fs = require('fs').promises;
const path = require('path');

const modulesToUpdate = [
    { dir: 'faculty', endpoints: { add: '/api/department/faculty/add', list: '/api/department/faculty/list', update: '/api/department/faculty/update', delete: '/api/department/faculty/delete', reorder: '/api/department/faculty/reorder' } },
    { dir: 'photo-gallery', endpoints: { add: '/api/department/photo-gallery/add', list: '/api/department/photo-gallery/list', update: '/api/department/photo-gallery/update', delete: '/api/department/photo-gallery/delete', reorder: '/api/department/photo-gallery/reorder' } },
    { dir: 'syllabus-workload', endpoints: { add: '/api/department/syllabus-workload/add', list: '/api/department/syllabus-workload/list', update: '/api/department/syllabus-workload/update', delete: '/api/department/syllabus-workload/delete', reorder: '/api/department/syllabus-workload/reorder' } },
    { dir: 'skill-course', endpoints: { add: '/api/department/skill-course/add', list: '/api/department/skill-course/list', update: '/api/department/skill-course/update', delete: '/api/department/skill-course/delete', reorder: '/api/department/skill-course/reorder' } },
    { dir: 'diploma-course', endpoints: { add: '/api/department/diploma-course/add', list: '/api/department/diploma-course/list', update: '/api/department/diploma-course/update', delete: '/api/department/diploma-course/delete', reorder: '/api/department/diploma-course/reorder' } },
    { dir: 'academic-calendar', endpoints: { add: '/api/department/academic-calendar/add', list: '/api/department/academic-calendar/list', update: '/api/department/academic-calendar/update', delete: '/api/department/academic-calendar/delete' } },
    { dir: 'phd-candidates', endpoints: { add: '/api/department/phd-candidates/add', list: '/api/department/phd-candidates/list', update: '/api/department/phd-candidates/update', delete: '/api/department/phd-candidates/delete', reorder: '/api/department/phd-candidates/reorder' } },
    { dir: 'workshops-conferences', endpoints: { add: '/api/department/workshops-conferences/add', list: '/api/department/workshops-conferences/list', update: '/api/department/workshops-conferences/update', delete: '/api/department/workshops-conferences/delete', reorder: '/api/department/workshops-conferences/reorder' } },
    { dir: 'student-centric-activities', endpoints: { add: '/api/department/student-centric-activities/add', list: '/api/department/student-centric-activities/list', update: '/api/department/student-centric-activities/update', delete: '/api/department/student-centric-activities/delete', reorder: '/api/department/student-centric-activities/reorder' } },
    { dir: 'extension-activities', endpoints: { add: '/api/department/extension-activities/add', list: '/api/department/extension-activities/list', update: '/api/department/extension-activities/update', delete: '/api/department/extension-activities/delete', reorder: '/api/department/extension-activities/reorder' } },
    { dir: 'mou-linkages', endpoints: { add: '/api/department/mou-linkages/add', list: '/api/department/mou-linkages/list', update: '/api/department/mou-linkages/update', delete: '/api/department/mou-linkages/delete', reorder: '/api/department/mou-linkages/reorder' } },
    { dir: 'placement-education', endpoints: { add: '/api/department/placement-education/add', list: '/api/department/placement-education/list', update: '/api/department/placement-education/update', delete: '/api/department/placement-education/delete' } },
    { dir: 'placed-students', endpoints: { add: '/api/department/placed-students/add', list: '/api/department/placed-students/list', update: '/api/department/placed-students/update', delete: '/api/department/placed-students/delete', reorder: '/api/department/placed-students/reorder' } }
];

async function checkAndReportPages() {
    const baseDir = path.join(process.cwd(), 'src', 'app', 'department');
    const report = {
        found: [],
        notFound: [],
        needsUpdate: []
    };

    console.log('========================================');
    console.log('Checking Frontend Pages');
    console.log('========================================\n');

    for (const module of modulesToUpdate) {
        const moduleDir = path.join(baseDir, module.dir);

        console.log(`📁 ${module.dir}:`);

        // Check for add page
        const addPagePath = path.join(moduleDir, 'add', 'page.js');
        try {
            await fs.access(addPagePath);
            console.log(`  ✓ add/page.js exists`);
            report.found.push(`${module.dir}/add/page.js`);

            // Check if it needs updating
            const content = await fs.readFile(addPagePath, 'utf8');
            if (content.includes('/api/admin/') || !content.includes('/api/department/')) {
                console.log(`    ⚠️  Needs API update`);
                report.needsUpdate.push(`${module.dir}/add/page.js`);
            }
        } catch (err) {
            console.log(`  ✗ add/page.js NOT FOUND`);
            report.notFound.push(`${module.dir}/add/page.js`);
        }

        // Check for manage page
        const managePagePath = path.join(moduleDir, 'manage', 'page.js');
        try {
            await fs.access(managePagePath);
            console.log(`  ✓ manage/page.js exists`);
            report.found.push(`${module.dir}/manage/page.js`);

            // Check if it needs updating
            const content = await fs.readFile(managePagePath, 'utf8');
            if (content.includes('/api/admin/') || !content.includes('/api/department/')) {
                console.log(`    ⚠️  Needs API update`);
                report.needsUpdate.push(`${module.dir}/manage/page.js`);
            }
        } catch (err) {
            console.log(`  ✗ manage/page.js NOT FOUND`);
            report.notFound.push(`${module.dir}/manage/page.js`);
        }

        console.log('');
    }

    console.log('========================================');
    console.log('Summary Report');
    console.log('========================================');
    console.log(`✓ Pages found: ${report.found.length}`);
    console.log(`✗ Pages not found: ${report.notFound.length}`);
    console.log(`⚠️  Pages needing update: ${report.needsUpdate.length}`);
    console.log('========================================\n');

    if (report.needsUpdate.length > 0) {
        console.log('Pages that need API endpoint updates:');
        report.needsUpdate.forEach(page => console.log(`  - ${page}`));
        console.log('');
    }

    if (report.notFound.length > 0) {
        console.log('Pages that don\'t exist yet:');
        report.notFound.forEach(page => console.log(`  - ${page}`));
        console.log('');
    }

    return report;
}

checkAndReportPages().catch(console.error);
