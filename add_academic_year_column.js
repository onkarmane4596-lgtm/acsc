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

        // Add academic_year column if it doesn't exist
        // simplified approach: try to add it, ignore error if exists or check information_schema

        // Easier: just generic ALTER TABLE, if it fails because it exists, that's fine (or catch error)
        try {
            await connection.execute(`
          ALTER TABLE feedback_student_curriculum 
          ADD COLUMN academic_year VARCHAR(20) NOT NULL DEFAULT '2024-25' AFTER id
        `);
            console.log('Column academic_year added.');
        } catch (e) {
            if (e.code === 'ER_DUP_FIELDNAME') {
                console.log('Column academic_year already exists.');
            } else {
                throw e;
            }
        }

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await connection.end();
    }
}

setup();
