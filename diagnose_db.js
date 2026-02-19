const pool = require('./src/lib/db').default;

async function checkData() {
    try {
        const tables = ['home_slider', 'downloads'];
        for (const table of tables) {
            try {
                const [rows] = await pool.query(`SELECT COUNT(*) as count FROM ${table}`);
                console.log(`Table: ${table} - Count: ${rows[0].count}`);
                if (rows[0].count > 0) {
                    const [data] = await pool.query(`SELECT * FROM ${table} LIMIT 1`);
                    console.log(`Table: ${table} - Sample Data:`, JSON.stringify(data[0], null, 2));
                }
            } catch (e) {
                console.log(`Table: ${table} - Error: ${e.message}`);
            }
        }
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkData();
