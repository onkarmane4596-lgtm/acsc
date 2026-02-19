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

        const link = '/FEEDBACK/Employers';
        const title = 'Employers Feedback on Curriculum';

        // Using 'url' as the column name based on prior successful tasks for Alumni.
        // Also assumed: year: '2024-25', type: 'General' or 'Employers'
        // I will use 'Employers' as type.

        // First check existence
        const [existing] = await connection.execute(
            'SELECT * FROM feedback_links WHERE url = ?',
            [link]
        );

        if (existing.length === 0) {
            await connection.execute(
                'INSERT INTO feedback_links (title, url, year, type) VALUES (?, ?, ?, ?)',
                [title, link, '2024-25', 'Employers']
            );
            console.log('Employers Feedback link inserted.');
        } else {
            console.log('Employers Feedback link already exists.');
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

insertLink();
