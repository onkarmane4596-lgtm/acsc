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

        await connection.execute('DROP TABLE IF EXISTS feedback_alumni');
        console.log('Table feedback_alumni dropped.');

        await connection.execute(`
      CREATE TABLE feedback_alumni (
        id INT AUTO_INCREMENT PRIMARY KEY,
        academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25',
        full_name VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        mobile VARCHAR(20) NOT NULL,
        occupation VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        year_of_passing VARCHAR(20) NOT NULL,
        department VARCHAR(100) NOT NULL,
        q1_curriculum_design VARCHAR(50),
        q2_global_competence VARCHAR(50),
        q3_employability VARCHAR(50),
        q4_syllabus_revision VARCHAR(50),
        q5_knowledge_base VARCHAR(50),
        q6_entrepreneurship VARCHAR(50),
        q7_implementation_plans VARCHAR(50),
        q8_regional_needs VARCHAR(50),
        q9_content_depth VARCHAR(50),
        q10_overall_opinion VARCHAR(50),
        suggestions TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

        console.log('Table feedback_alumni re-created with academic_year.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

recreateTable();
