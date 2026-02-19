const mysql = require('mysql2/promise');

async function insertLink() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'nagthane'
    });

    try {
        console.log('Connected to database.');

        // Insert the new link if it doesn't exist
        const [rows] = await connection.execute('SELECT * FROM feedback_links WHERE url = ?', ['/FEEDBACK/Students-College']);

        if (rows.length === 0) {
            await connection.execute(`
          INSERT INTO feedback_links (title, url, year, type)
          VALUES (?, ?, ?, ?)
        `, ['Student Feedback on College 2024-25', '/FEEDBACK/Students-College', '2024-25', 'Student']);
            console.log('Link inserted.');
        } else {
            console.log('Link already exists.');
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

insertLink();
