import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function checkSchema() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        const [columns] = await connection.execute("SHOW COLUMNS FROM announcements");
        console.log("Columns:", columns);

        await connection.end();
    } catch (error) {
        console.error("Database error:", error);
    }
}

checkSchema();
