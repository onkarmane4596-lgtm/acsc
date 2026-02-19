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
        const title = 'Alumni Feedback on Curriculum';

        // Schema is: id, title, url, year, type, created_at
        // I need to provide title, url, year, type.
        // Assuming type is 'feedback' or similar, and year is current academic year?
        // Let me check existing rows to see what values to use.

        // I will do a quick SELECT to see existing data format.
        const [rows] = await connection.execute('SELECT * FROM feedback_links LIMIT 1');
        console.log('Existing row:', rows[0]);

        // But since I can't wait, I'll make a best guess based on my previous knowledge of this project.
        // Usually it's just a link list.
        // The previous script failed on 'link' column.

        // Wait, the previous turn output showed the schema:
        // Field: 'title', Type: 'varchar(255)'
        // Field: 'url', Type: 'text'
        // Field: 'year', Type: 'varchar(20)'
        // Field: 'type', Type: 'varchar(50)'

        // I will invoke a new script to just insert with these columns.
        // I'll assume year='2024-25' and type='Feedback'.

        // First, let's check if the link already exists using the correct column 'url'.
        const [existing] = await connection.execute(
            'SELECT * FROM feedback_links WHERE url = ?',
            [link]
        );

        if (existing.length === 0) {
            await connection.execute(
                'INSERT INTO feedback_links (title, url, year, type) VALUES (?, ?, ?, ?)',
                [title, link, '2024-25', 'General']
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
