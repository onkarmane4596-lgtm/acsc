import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function testQuery() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        const query = `
            SELECT 
                id, 
                title, 
                category as type, 
                notice_date as date, 
                pdf_path as pdfUrl, 
                'medium' as priority, 
                COALESCE(title, '') as description
            FROM announcements 
            ORDER BY notice_date DESC, created_at DESC
        `;

        const [rows] = await connection.execute(query);
        console.log(`Query successful. Found ${rows.length} rows.`);
        if (rows.length > 0) console.log("Sample:", rows[0]);

        await connection.end();
    } catch (error) {
        console.error("Database query error:", error);
    }
}

testQuery();
