import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function checkTable() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute("SHOW TABLES LIKE 'iqac_alerts'");

        if (rows.length === 0) {
            console.log("Table 'iqac_alerts' does NOT exist.");

            // Create the table
            const createTableQuery = `
                CREATE TABLE iqac_alerts (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    description TEXT,
                    department VARCHAR(100),
                    url VARCHAR(255),
                    is_read BOOLEAN DEFAULT FALSE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `;
            await connection.execute(createTableQuery);
            console.log("Table 'iqac_alerts' created successfully.");

            // Insert some dummy data
            const insertQuery = `
                INSERT INTO iqac_alerts (title, description, department, url) VALUES 
                ('New NAAC Guidelines', 'Please review the new guidelines for 2026.', 'IQAC', '/admin/naac-docs'),
                ('Pending AQAR Submission', 'AQAR for 2025 is pending submission.', 'Administration', '/admin/aqar-documents'),
                ('New Faculty Registered', 'Dr. Smith has joined the Chemistry dept.', 'HR', '/admin/faculty')
            `;
            await connection.execute(insertQuery);
            console.log("Dummy data inserted.");

        } else {
            console.log("Table 'iqac_alerts' exists.");
            const [cols] = await connection.execute("DESCRIBE iqac_alerts");
            console.log("Columns:", cols.map(c => c.Field).join(", "));
        }

        await connection.end();
    } catch (error) {
        console.error("Error:", error);
    }
}

checkTable();
