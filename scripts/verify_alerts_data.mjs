import mysql from 'mysql2/promise';

import pool from '../src/lib/db.js';

async function verifyAlerts() {
    try {
        console.log("Checking iqac_alerts table content...");
        const [rows] = await pool.query("SELECT * FROM iqac_alerts");
        console.log("Row count:", rows.length);
        console.log("Rows:", rows);
    } catch (error) {
        console.error("Error verifying alerts:", error);
    } finally {
        // If pool has an end method, call it. But db.js usually exports a pool that we might not want to close if we were in app, 
        // but here it's a script. However, since we import from src/lib/db.js which uses dotenv, we need to run this with dotenv loaded or use the hardcoded creds from db.js if they are there.
        // Actually, importing from src in a standalone script might be tricky due to alias imports (@/lib/db).
        // Let's verify db.js content first.
        process.exit();
    }
}

// verifyAlerts();
// Instead of importing the app code which might have aliases, let's just make a standalone query script using creds found in db.js or .env
