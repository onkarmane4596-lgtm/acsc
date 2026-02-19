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
      CREATE TABLE IF NOT exists feedback_students_college (
        id INT AUTO_INCREMENT PRIMARY KEY,
        academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25',
        email VARCHAR(255) NOT NULL,
        student_name VARCHAR(255) NOT NULL,
        contact_no VARCHAR(20) NOT NULL,
        address TEXT NOT NULL,
        class_name VARCHAR(50) NOT NULL,
        prn_number VARCHAR(50),
        department VARCHAR(100),
        q1_office_staff VARCHAR(50),
        q2_library_staff VARCHAR(50),
        q3_online_resources VARCHAR(50),
        q4_internet_facility VARCHAR(50),
        q5_prescribed_books VARCHAR(50),
        q6_results_display VARCHAR(50),
        q7_common_rooms VARCHAR(50),
        q8_toilets_clean VARCHAR(50),
        q9_classrooms_clean VARCHAR(50),
        q10_green_campus VARCHAR(50),
        q11_drinking_water VARCHAR(50),
        q12_disabled_access VARCHAR(50),
        q13_placement_cell VARCHAR(50),
        q14_grievance_cell VARCHAR(50),
        q15_computer_lab VARCHAR(50),
        suggestions TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Table feedback_students_college created or already exists.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

createTable();
