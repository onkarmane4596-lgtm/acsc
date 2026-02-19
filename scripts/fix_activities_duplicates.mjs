import mysql from "mysql2/promise";

async function fixActivitiesDuplicates() {
    try {
        const connection = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: "",
            database: "nagthane",
        });

        console.log("Connected to database.");

        // Check for duplicate IDs
        const [rows] = await connection.execute(`
      SELECT id, COUNT(*) as count 
      FROM activities 
      GROUP BY id 
      HAVING count > 1
    `);

        if (rows.length > 0) {
            console.log(`Found ${rows.length} duplicate IDs in activities.`);

            console.log("Creating temporary table for cleanup...");
            await connection.execute('CREATE TABLE activities_temp LIKE activities;');
            await connection.execute('INSERT INTO activities_temp SELECT * FROM activities GROUP BY id;');

            await connection.execute('DROP TABLE activities;');
            await connection.execute('RENAME TABLE activities_temp TO activities;');

            console.log("Duplicates removed via table recreation.");

        } else {
            console.log("No duplicate IDs found in activities.");
        }

        // Ensure ID is Primary Key
        try {
            await connection.execute('ALTER TABLE activities ADD PRIMARY KEY (id);');
            console.log("Added PRIMARY KEY constraint to id.");
        } catch (e) {
            if (e.code === 'ER_MULTIPLE_PRI_KEY') {
                console.log("Primary Key already exists.");
            } else {
                console.log("Could not add Primary Key:", e.message);
            }
        }

        await connection.end();
    } catch (error) {
        console.error("Error fixing duplicates:", error);
    }
}

fixActivitiesDuplicates();
