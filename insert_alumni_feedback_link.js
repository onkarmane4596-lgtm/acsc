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

        const link = '/FEEDBACK/Alumni';
        const label = 'Alumni Feedback on Curriculum';

        // Check if link exists
        const [rows] = await connection.execute(
            'SELECT * FROM feedback_links WHERE link = ?',
            [link]
        );

        if (rows.length === 0) {
            await connection.execute(
                'INSERT INTO feedback_links (label, link) VALUES (?, ?)',
                [label, link]
            );
            console.log('Alumni Feedback link inserted.');
        } else {
            console.log('Alumni Feedback link already exists.');
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

insertLink();
