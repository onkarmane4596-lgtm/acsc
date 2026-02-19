const mysql = require('mysql2/promise');

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane"
};

async function fixSchema() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);

        console.log("Adding columns...");
        // Add cycle column
        try {
            await connection.query("ALTER TABLE naac_certificates ADD COLUMN cycle VARCHAR(255)");
            console.log("Added 'cycle' column.");
        } catch (e) {
            console.log("'cycle' column might already exist or error:", e.message);
        }

        // Add cgpa column
        try {
            await connection.query("ALTER TABLE naac_certificates ADD COLUMN cgpa VARCHAR(255)");
            console.log("Added 'cgpa' column.");
        } catch (e) {
            console.log("'cgpa' column might already exist or error:", e.message);
        }

        // Add file_url column (or check if we should rename file_path)
        // Since file_path exists, let's keep it but add file_url to match code
        try {
            await connection.query("ALTER TABLE naac_certificates ADD COLUMN file_url VARCHAR(255)");
            console.log("Added 'file_url' column.");
        } catch (e) {
            console.log("'file_url' column might already exist or error:", e.message);
        }

        console.log("Schema update complete.");

    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) await connection.end();
    }
}

fixSchema();
