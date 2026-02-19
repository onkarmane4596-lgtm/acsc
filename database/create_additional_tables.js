// Script to create additional department database tables (12 modules, 15 tables)
const mysql = require('mysql2/promise');

async function createAdditionalTables() {
    let connection;

    try {
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'nagthane'
        });

        console.log('✓ Connected to MySQL database: nagthane\n');

        const tables = [
            {
                name: 'dept_faculty',
                query: `CREATE TABLE IF NOT EXISTS dept_faculty (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    name VARCHAR(255) NOT NULL,
                    designation VARCHAR(255) NOT NULL,
                    qualification TEXT,
                    email VARCHAR(255),
                    phone VARCHAR(20),
                    image_path VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_photo_gallery',
                query: `CREATE TABLE IF NOT EXISTS dept_photo_gallery (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    title VARCHAR(255) NOT NULL,
                    description TEXT,
                    image_path VARCHAR(500) NOT NULL,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_syllabus',
                query: `CREATE TABLE IF NOT EXISTS dept_syllabus (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    program VARCHAR(255) NOT NULL,
                    semester VARCHAR(50) NOT NULL,
                    syllabus_pdf VARCHAR(500),
                    workload_pdf VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_skill_courses',
                query: `CREATE TABLE IF NOT EXISTS dept_skill_courses (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    course_name VARCHAR(255) NOT NULL,
                    duration VARCHAR(100),
                    description TEXT,
                    syllabus_pdf VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_diploma_courses',
                query: `CREATE TABLE IF NOT EXISTS dept_diploma_courses (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    course_name VARCHAR(255) NOT NULL,
                    duration VARCHAR(100),
                    eligibility TEXT,
                    syllabus_pdf VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_academic_calendar',
                query: `CREATE TABLE IF NOT EXISTS dept_academic_calendar (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    academic_year VARCHAR(50) NOT NULL,
                    description TEXT,
                    calendar_pdf VARCHAR(500) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_phd_candidates',
                query: `CREATE TABLE IF NOT EXISTS dept_phd_candidates (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    student_name VARCHAR(255) NOT NULL,
                    guide_name VARCHAR(255) NOT NULL,
                    topic TEXT NOT NULL,
                    registration_date DATE,
                    status ENUM('ongoing', 'completed') DEFAULT 'ongoing',
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_workshops_conferences',
                query: `CREATE TABLE IF NOT EXISTS dept_workshops_conferences (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    title VARCHAR(255) NOT NULL,
                    type ENUM('workshop', 'conference') NOT NULL,
                    event_date DATE NOT NULL,
                    venue TEXT,
                    description TEXT,
                    images TEXT,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_student_activities',
                query: `CREATE TABLE IF NOT EXISTS dept_student_activities (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    activity_name VARCHAR(255) NOT NULL,
                    activity_date DATE NOT NULL,
                    description TEXT,
                    images TEXT,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_extension_activities',
                query: `CREATE TABLE IF NOT EXISTS dept_extension_activities (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    activity_name VARCHAR(255) NOT NULL,
                    activity_date DATE NOT NULL,
                    description TEXT,
                    impact TEXT,
                    images TEXT,
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_mou_linkages',
                query: `CREATE TABLE IF NOT EXISTS dept_mou_linkages (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    organization_name VARCHAR(255) NOT NULL,
                    mou_type VARCHAR(100),
                    signing_date DATE NOT NULL,
                    validity_period VARCHAR(100),
                    document_pdf VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_placement_data',
                query: `CREATE TABLE IF NOT EXISTS dept_placement_data (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    academic_year VARCHAR(50) NOT NULL,
                    total_students INT NOT NULL,
                    placed_count INT DEFAULT 0,
                    higher_ed_count INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            },
            {
                name: 'dept_placed_students',
                query: `CREATE TABLE IF NOT EXISTS dept_placed_students (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    dept_id INT NOT NULL,
                    student_name VARCHAR(255) NOT NULL,
                    company_name VARCHAR(255) NOT NULL,
                    package VARCHAR(100),
                    year VARCHAR(50) NOT NULL,
                    image_path VARCHAR(500),
                    display_order INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
                )`
            }
        ];

        console.log('Creating 15 additional tables...\n');
        let successCount = 0;

        for (const table of tables) {
            try {
                await connection.execute(table.query);
                console.log(`✓ Table created/verified: ${table.name}`);
                successCount++;
            } catch (error) {
                console.error(`✗ Error creating ${table.name}: ${error.message}`);
            }
        }

        console.log(`\n========================================`);
        console.log(`RESULTS: ${successCount}/15 tables created successfully`);
        console.log(`========================================\n`);

        // Verify all dept tables
        const [allTables] = await connection.execute("SHOW TABLES LIKE 'dept_%'");
        console.log(`Total dept_* tables in database: ${allTables.length}`);
        allTables.forEach((row, index) => {
            console.log(`  ${index + 1}. ${Object.values(row)[0]}`);
        });

    } catch (error) {
        console.error('\n❌ ERROR:', error.message);
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('\n✓ Database connection closed\n');
        }
    }
}

console.log('========================================');
console.log('Additional Department Tables Creation');
console.log('========================================\n');

createAdditionalTables().catch(console.error);
