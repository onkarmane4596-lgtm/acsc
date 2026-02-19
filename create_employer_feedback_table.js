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
      CREATE TABLE IF NOT EXISTS feedback_employers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25',
        employer_name VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        organization VARCHAR(255) NOT NULL,
        mobile VARCHAR(20) NOT NULL,
        email VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        q1_knowledge_base VARCHAR(50),
        q2_relevant_skills VARCHAR(50),
        q3_innovative_thinking VARCHAR(50),
        q4_relevant_technology VARCHAR(50),
        q5_emphasis_on_values VARCHAR(50),
        q6_professional_ethics VARCHAR(50),
        q7_competency_level VARCHAR(50),
        q8_organizational_contribution VARCHAR(50),
        suggestions TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Table feedback_employers created successfully.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

createTable();
