const mysql = require('mysql2/promise');

async function createTable() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'nagthane'
    });

    try {
        console.log('Connected to database.');

        await connection.execute(`
      CREATE TABLE IF NOT exists feedback_teachers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25',
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        mobile VARCHAR(20) NOT NULL,
        department VARCHAR(100) NOT NULL,
        designation VARCHAR(100) NOT NULL,
        experience_years VARCHAR(50) NOT NULL,
        q1_syllabus_suitability VARCHAR(50),
        q2_aims_objectives VARCHAR(50),
        q3_course_content VARCHAR(50),
        q4_reference_books VARCHAR(50),
        q5_library_resources VARCHAR(50),
        q6_infra_classrooms VARCHAR(50),
        q7_infra_labs VARCHAR(50),
        q8_ict_facilities VARCHAR(50),
        q9_cleanliness VARCHAR(50),
        q10_admin_support VARCHAR(50),
        suggestions TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Table feedback_teachers created or already exists.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

createTable();
