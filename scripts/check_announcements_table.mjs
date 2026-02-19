import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function checkAnnouncementsTable() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        // Check if table exists
        const [rows] = await connection.execute("SHOW TABLES LIKE 'announcements'");

        if (rows.length === 0) {
            console.log("Table 'announcements' does NOT exist. Creating...");
            const createTableQuery = `
                CREATE TABLE announcements (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    description TEXT,
                    date DATE NOT NULL,
                    type VARCHAR(50) DEFAULT 'General',
                    priority VARCHAR(20) DEFAULT 'medium',
                    pdf_url VARCHAR(255),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            `;
            await connection.execute(createTableQuery);
            console.log("Table 'announcements' created.");

            // Insert dummy data
            const insertQuery = `
                INSERT INTO announcements (title, description, date, type, priority, pdf_url) VALUES 
                ('Advertisement of CHB faculty 2025-26', 'Applications invited for CHB faculty.', CURDATE(), 'Academic', 'high', '/uploads/announcements/chb.pdf'),
                ('Guest Lecture on Nanomaterials', 'Dept of Chemistry Guest Lecture.', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'Academic', 'medium', NULL),
                ('Annual College Day', 'Celebration details.', DATE_SUB(CURDATE(), INTERVAL 12 DAY), 'Cultural', 'medium', NULL)
            `;
            try {
                await connection.execute(insertQuery);
                console.log("Dummy data inserted.");
            } catch (e) {
                console.log("Error inserting dummy data:", e.message);
            }

        } else {
            console.log("Table 'announcements' exists.");
            const [data] = await connection.execute("SELECT * FROM announcements");
            console.log(`Found ${data.length} announcements.`);
            if (data.length > 0) console.log("Sample:", data[0]);
        }

        await connection.end();
    } catch (error) {
        console.error("Database error:", error);
    }
}

checkAnnouncementsTable();
