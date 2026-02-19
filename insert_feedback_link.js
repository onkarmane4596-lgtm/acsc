const mysql = require('mysql2/promise');

async function setup() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'nagthane'
    });

    try {
        console.log('Connected to database.');

        await connection.execute(
            "INSERT INTO feedback_links (title, url, year, type) VALUES (?, ?, ?, ?)",
            ['Student Feedback on Curriculum (Internal)', '/FEEDBACK/Student-Curriculum-Feedback', '2024-25', 'Students']
        );
        console.log('Link inserted successfully.');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

setup();
