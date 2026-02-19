import mysql from 'mysql2/promise';

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "nagthane",
};

async function checkSliderTable() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        console.log("Connected to database:", dbConfig.database);

        // Check if table exists
        const [rows] = await connection.execute("SHOW TABLES LIKE 'home_slider'");

        if (rows.length === 0) {
            console.log("Table 'home_slider' does NOT exist. Creating...");
            const createTableQuery = `
                CREATE TABLE home_slider (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(255),
                    image_path VARCHAR(255) NOT NULL,
                    author VARCHAR(100),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            `;
            await connection.execute(createTableQuery);
            console.log("Table 'home_slider' created.");

            // Insert dummy data
            const insertQuery = `
                INSERT INTO home_slider (title, image_path, author) VALUES 
                ('Welcome to Nagthane', '/images/home/college_building.jpg', 'Admin'),
                ('Campus Life', '/images/home/campus_life.jpg', 'Admin'),
                ('Events & Activities', '/images/home/events.jpg', 'Admin')
            `;
            // Note: Adjust image paths if they don't exist, or use placeholders
            try {
                await connection.execute(insertQuery);
                console.log("Dummy data inserted.");
            } catch (e) {
                console.log("Error inserting dummy data (maybe duplicate or path issue):", e.message);
            }

        } else {
            console.log("Table 'home_slider' exists.");
            const [data] = await connection.execute("SELECT * FROM home_slider");
            console.log(`Found ${data.length} slides.`);
            if (data.length > 0) console.log("Sample:", data[0]);
        }

        await connection.end();
    } catch (error) {
        console.error("Database error:", error);
    }
}

checkSliderTable();
