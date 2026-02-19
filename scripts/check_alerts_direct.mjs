import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function checkAlerts() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        const [rows] = await connection.execute("SELECT id, title FROM home_slider");
        console.log(`Found ${rows.length} alerts.`);
        console.log("All IDs:", rows.map(r => r.id));
        if (rows.length > 0) {
            console.log("Sample alert:", rows[0]);
        } else {
            console.log("Table is empty.");
        }

        await connection.end();
    } catch (error) {
        console.error("Database error:", error);
    }
}

checkAlerts();
