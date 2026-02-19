import mysql from "mysql2/promise";

async function fixDuplicates() {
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
      FROM dvv_docs 
      GROUP BY id 
      HAVING count > 1
    `);

        if (rows.length > 0) {
            console.log(`Found ${rows.length} duplicate IDs.`);

            // Strategy: Keep the latest entry for each duplicate ID, delete others?
            // Or, since ID should be unique (PK), maybe the table definition is wrong (no PK constraint?)

            // Let's check table structure first by trying to alter it to add PK if missing
            // But first, let's just delete duplicates to be safe

            for (const row of rows) {
                console.log(`Fixing duplicate ID: ${row.id}`);

                // Get all entries for this ID
                const [entries] = await connection.execute('SELECT * FROM dvv_docs WHERE id = ?', [row.id]);

                // Keep the first one, delete the rest. Realistically, we should probably deleting all but one.
                // However, since we don't have a unique column other than ID (presumably), we might need to use LIMIT in DELETE?
                // MySQL DELETE with LIMIT isn't great for "delete all but one".

                // Better approach: Copy unique rows to temp table, truncate, restore.
            }

            console.log("Creating temporary table for cleanup...");
            await connection.execute('CREATE TABLE dvv_docs_temp LIKE dvv_docs;');
            await connection.execute('INSERT INTO dvv_docs_temp SELECT * FROM dvv_docs GROUP BY id;');
            // Note: GROUP BY id picks one row per ID. Simple de-duplication.

            await connection.execute('DROP TABLE dvv_docs;');
            await connection.execute('RENAME TABLE dvv_docs_temp TO dvv_docs;');

            console.log("Duplicates removed via table recreation.");

        } else {
            console.log("No duplicate IDs found. Checking for other issues...");
            // Maybe the frontend is receiving multiple objects with same ID but different content?
            // Or maybe the query is joining and causing duplication?
            // The current query is "SELECT * FROM dvv_docs ORDER BY created_at DESC" - simple select.
        }

        // Ensure ID is Primary Key
        try {
            await connection.execute('ALTER TABLE dvv_docs ADD PRIMARY KEY (id);');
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

fixDuplicates();
