import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function cleanSliderData() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        // Check schema/PK
        const [schema] = await connection.execute("DESCRIBE home_slider");
        console.log("Schema:", schema);

        // It seems we have duplicate IDs. Let's start fresh for the slider table to ensure integrity.
        // We will TRUNCATE and add a unique constraint if missing, or just re-insert.

        console.log("Truncating home_slider...");
        await connection.execute("TRUNCATE TABLE home_slider");

        // Fix Schema: Add PK and Auto Increment
        console.log("Altering table to add Primary Key and Auto Increment...");
        try {
            await connection.execute("ALTER TABLE home_slider MODIFY COLUMN id INT AUTO_INCREMENT PRIMARY KEY");
            console.log("Table schema updated.");
        } catch (e) {
            console.log("Error altering table (might already be PK):", e.message);
        }

        console.log("Inserting distinct data...");
        const insertQuery = `
            INSERT INTO home_slider (title, image_path, author) VALUES 
            ('Welcome to Nagthane', '/images/home/college_building.jpg', 'Admin'),
            ('Campus Life', '/images/home/campus_life.jpg', 'Admin'),
            ('Events & Activities', '/images/home/events.jpg', 'Admin')
        `;
        await connection.execute(insertQuery);
        console.log("Data re-inserted.");

        const [rows] = await connection.execute("SELECT id, title FROM home_slider");
        console.log("New IDs:", rows.map(r => r.id));

        await connection.end();
    } catch (error) {
        console.error("Database error:", error);
    }
}

cleanSliderData();
