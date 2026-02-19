const mysql = require('mysql2/promise');

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane"
};

async function checkSchema() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.query("DESCRIBE naac_certificates");
        console.log("--- COLUMNS START ---");
        rows.forEach(row => console.log(row.Field));
        console.log("--- COLUMNS END ---");
    } catch (error) {
        console.error('Error:', error);
    } finally {
        if (connection) await connection.end();
    }
}

checkSchema();
