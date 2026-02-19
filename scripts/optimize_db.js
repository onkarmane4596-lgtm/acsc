const mysql = require('mysql2/promise');

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
    multipleStatements: true
};

async function optimizeDatabase() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to database.');

        const queries = [
            // Activities
            "CREATE INDEX idx_activities_date ON activities(activity_date)",
            "CREATE INDEX idx_activities_created ON activities(created_at)",

            // Notices
            "CREATE INDEX idx_notices_date ON notices(notice_date)",
            "CREATE INDEX idx_notices_created ON notices(created_at)",

            // Announcements
            "CREATE INDEX idx_announcements_date ON announcements(notice_date)",
            "CREATE INDEX idx_announcements_created ON announcements(created_at)",

            // Events
            "CREATE INDEX idx_events_date ON events(event_date)",
            "CREATE INDEX idx_events_created ON events(created_at)"
        ];

        for (const query of queries) {
            try {
                await connection.query(query);
                console.log(`Executed: ${query}`);
            } catch (err) {
                if (err.code === 'ER_DUP_KEYNAME') {
                    console.log(`Index already exists, skipping: ${query}`);
                } else {
                    console.error(`Error executing ${query}:`, err.message);
                }
            }
        }

        console.log('Database optimization completed.');

    } catch (error) {
        console.error('Database connection failed:', error);
    } finally {
        if (connection) await connection.end();
    }
}

optimizeDatabase();
