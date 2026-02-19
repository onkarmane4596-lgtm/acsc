// Enhanced script to create department database tables
const mysql = require('mysql2/promise');
const fs = require('fs').promises;
const path = require('path');

async function createTables() {
    let connection;

    try {
        // Create connection
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '', // Add your password here if needed
            database: 'nagthane'
        });

        console.log('✓ Connected to MySQL database: nagthane\n');

        // Check existing tables
        console.log('Checking existing department tables...');
        const [existingTables] = await connection.execute(
            "SHOW TABLES LIKE 'dept_%'"
        );

        if (existingTables.length > 0) {
            console.log(`Found ${existingTables.length} existing dept_* tables:`);
            existingTables.forEach((row) => {
                console.log(`  - ${Object.values(row)[0]}`);
            });
            console.log('');
        } else {
            console.log('No existing dept_* tables found.\n');
        }

        // Define all table creation queries
        const tables = [
            {
                name: 'dept_research_advisory',
                query: `CREATE TABLE IF NOT EXISTS dept_research_advisory (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    name VARCHAR(255) NOT NULL,
                    organization TEXT NOT NULL,
                    designation VARCHAR(255) NOT NULL,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_industrial_advisory',
                query: `CREATE TABLE IF NOT EXISTS dept_industrial_advisory (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    name VARCHAR(255) NOT NULL,
                    organization TEXT NOT NULL,
                    designation VARCHAR(255) NOT NULL,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_research_publications',
                query: `CREATE TABLE IF NOT EXISTS dept_research_publications (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    title TEXT NOT NULL,
                    journal VARCHAR(255) NOT NULL,
                    authors TEXT NOT NULL,
                    year INT NOT NULL,
                    link_type ENUM('url', 'pdf') NOT NULL,
                    link_url TEXT,
                    pdf_path VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_achievements_staff',
                query: `CREATE TABLE IF NOT EXISTS dept_achievements_staff (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    title TEXT NOT NULL,
                    read_more_type ENUM('link', 'text') NOT NULL,
                    read_more_value TEXT NOT NULL,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_achievements_student',
                query: `CREATE TABLE IF NOT EXISTS dept_achievements_student (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    title TEXT NOT NULL,
                    read_more_type ENUM('link', 'text') NOT NULL,
                    read_more_value TEXT NOT NULL,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_about_images',
                query: `CREATE TABLE IF NOT EXISTS dept_about_images (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    image_path VARCHAR(500) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_about_text',
                query: `CREATE TABLE IF NOT EXISTS dept_about_text (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    content TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            }
        ];

        // Create each table
        console.log('Creating tables...\n');
        let successCount = 0;
        let errorCount = 0;

        for (const table of tables) {
            try {
                await connection.execute(table.query);
                console.log(`✓ Table created/verified: ${table.name}`);
                successCount++;
            } catch (error) {
                console.error(`✗ Error creating ${table.name}: ${error.message}`);
                errorCount++;
            }
        }

        console.log(`\n========================================`);
        console.log(`RESULTS: ${successCount} successful, ${errorCount} errors`);
        console.log(`========================================\n`);

        // Verify final state
        const [finalTables] = await connection.execute(
            "SHOW TABLES LIKE 'dept_%'"
        );

        console.log(`Total dept_* tables in database: ${finalTables.length}`);
        finalTables.forEach((row, index) => {
            const tableName = Object.values(row)[0];
            console.log(`  ${index + 1}. ${tableName}`);
        });

        // Show table structures
        console.log('\n========================================');
        console.log('Table Structures:');
        console.log('========================================\n');

        for (const row of finalTables) {
            const tableName = Object.values(row)[0];
            const [columns] = await connection.execute(`DESCRIBE ${tableName}`);
            console.log(`${tableName}:`);
            columns.forEach(col => {
                console.log(`  - ${col.Field} (${col.Type})`);
            });
            console.log('');
        }

    } catch (error) {
        console.error('\n========================================');
        console.error('ERROR:', error.message);
        console.error('========================================\n');

        if (error.code === 'ECONNREFUSED') {
            console.log('❌ MySQL server is not running!');
            console.log('   Please start your MySQL/XAMPP/WAMP server.');
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('❌ Access denied!');
            console.log('   Check your MySQL username and password in the script.');
        } else if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('❌ Database "nagthane" does not exist!');
            console.log('   Please create the database first.');
        } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            console.log('❌ Foreign key constraint error!');
            console.log('   Make sure the "department" table exists with dept_id column.');
        }

        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('✓ Database connection closed\n');
        }
    }
}

// Run the script
console.log('========================================');
console.log('Department Tables Creation Script');
console.log('========================================\n');

createTables().catch(console.error);
