const mysql = require('mysql2/promise');

async function recreateTable() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'nagthane'
    });

    try {
        console.log('Connected to database.');

        // DROP the table first
        await connection.execute('DROP TABLE IF EXISTS feedback_teachers');
        console.log('Table feedback_teachers dropped.');

        // CREATE with new schema
        await connection.execute(`
      CREATE TABLE feedback_teachers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25',
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        mobile VARCHAR(20) NOT NULL,
        department VARCHAR(100) NOT NULL,
        designation VARCHAR(100) NOT NULL,
        subject VARCHAR(100) NOT NULL,
        experience_years VARCHAR(50),
        q1_theory_application_balance VARCHAR(50),
        q2_course_outcomes_understood VARCHAR(50),
        q3_objectives_defined VARCHAR(50),
        q4_employment_orientation VARCHAR(50),
        q5_cross_cutting_issues VARCHAR(50),
        q6_increased_interest VARCHAR(50),
        q7_research_possibilities VARCHAR(50),
        q8_global_competency_ict VARCHAR(50),
        q9_needs_of_society VARCHAR(50),
        q10_academic_flexibility VARCHAR(50),
        q11_admin_friendly VARCHAR(50),
        q12_library_books VARCHAR(50),
        q13_conducive_environment VARCHAR(50),
        q14_skill_upgrade_opps VARCHAR(50),
        q15_ict_facilities VARCHAR(50),
        suggestions TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Table feedback_teachers re-created with new schema.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

recreateTable();
