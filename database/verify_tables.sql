-- Quick verification queries
-- Run these after creating the tables to verify everything is set up correctly

-- 1. Show all department tables
SHOW TABLES LIKE 'dept_%';

-- 2. Verify table structures
DESCRIBE dept_research_advisory;
DESCRIBE dept_industrial_advisory;
DESCRIBE dept_research_publications;
DESCRIBE dept_achievements_staff;
DESCRIBE dept_achievements_student;
DESCRIBE dept_about_images;
DESCRIBE dept_about_text;

-- 3. Check foreign key constraints
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM
    INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE
    REFERENCED_TABLE_NAME = 'department'
    AND TABLE_SCHEMA = 'nagthane';

-- 4. Count records in each table (should all be 0 initially)
SELECT 'dept_research_advisory' as table_name, COUNT(*) as count FROM dept_research_advisory
UNION ALL
SELECT 'dept_industrial_advisory', COUNT(*) FROM dept_industrial_advisory
UNION ALL
SELECT 'dept_research_publications', COUNT(*) FROM dept_research_publications
UNION ALL
SELECT 'dept_achievements_staff', COUNT(*) FROM dept_achievements_staff
UNION ALL
SELECT 'dept_achievements_student', COUNT(*) FROM dept_achievements_student
UNION ALL
SELECT 'dept_about_images', COUNT(*) FROM dept_about_images
UNION ALL
SELECT 'dept_about_text', COUNT(*) FROM dept_about_text;
