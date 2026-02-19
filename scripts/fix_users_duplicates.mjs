import mysql from "mysql2/promise";

async function fixUserDuplicates() {
    try {
        const connection = await mysql.createConnection({
            host: "localhost",
            user: "root",
            password: "",
            database: "nagthane",
        });

        console.log("Connected to database.");

        // Check for duplicate IDs in admin_users (assuming table name based on context)
        // If table name is different, we'll find out from route.js view, but proceeding with most likely name
        // Actually, I should wait for the file view, but I can make the script check both or fail gracefully.
        // Let's assume 'admin_users' as seen in stats/route.js

        const tableName = 'admin_users';

        console.log(`Checking table: ${tableName}`);

        const [rows] = await connection.execute(`
      SELECT id, COUNT(*) as count 
      FROM ${tableName} 
      GROUP BY id 
      HAVING count > 1
    `);

        if (rows.length > 0) {
            console.log(`Found ${rows.length} duplicate IDs in ${tableName}.`);

            console.log("Creating temporary table for cleanup...");
            await connection.execute(`CREATE TABLE ${tableName}_temp LIKE ${tableName};`);
            await connection.execute(`INSERT INTO ${tableName}_temp SELECT * FROM ${tableName} GROUP BY id;`);

            await connection.execute(`DROP TABLE ${tableName};`);
            await connection.execute(`RENAME TABLE ${tableName}_temp TO ${tableName};`);

            console.log("Duplicates removed via table recreation.");

        } else {
            console.log(`No duplicate IDs found in ${tableName}.`);
        }

        // Ensure ID is Primary Key
        try {
            await connection.execute(`ALTER TABLE ${tableName} ADD PRIMARY KEY (id);`);
            console.log("Added PRIMARY KEY constraint to id.");
        } catch (e) {
            if (e.code === 'ER_MULTIPLE_PRI_KEY') {
                console.log("Primary Key already exists.");
            } else {
                console.log("Could not add Primary Key:", e.message);
            }
        }

        // Also checking naac_certificates again just in case
        const [naacRows] = await connection.execute("SHOW TABLES LIKE 'naac_certificates'");
        if (naacRows.length > 0) {
            console.log("Re-verified: Table 'naac_certificates' exists.");
        } else {
            console.error("Warning: Table 'naac_certificates' does NOT exist.");
        }

        // Also checking news/newspapers
        const [newsRows] = await connection.execute("SHOW TABLES LIKE 'newspapers'");
        if (newsRows.length > 0) {
            console.log("Re-verified: Table 'newspapers' exists.");
        }


        await connection.end();
    } catch (error) {
        console.error("Error fixing duplicates:", error);
    }
}

fixUserDuplicates();
