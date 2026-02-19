@echo off
REM Database Setup Script for Department Tables
REM This script will create all 7 department-specific tables

echo ========================================
echo Creating Department Database Tables
echo ========================================
echo.

REM Check if MySQL is accessible
where mysql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: MySQL command not found in PATH
    echo.
    echo Please use one of these alternatives:
    echo 1. Open phpMyAdmin and import: database\dept_tables.sql
    echo 2. Use MySQL Workbench to run: database\dept_tables.sql
    echo 3. Add MySQL to your PATH and run this script again
    echo.
    pause
    exit /b 1
)

echo Found MySQL installation
echo.
echo Running SQL file...
echo.

mysql -u root -p nagthane < "%~dp0dept_tables.sql"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo SUCCESS! All tables created
    echo ========================================
    echo.
    echo Created 7 tables:
    echo   1. dept_research_advisory
    echo   2. dept_industrial_advisory
    echo   3. dept_research_publications
    echo   4. dept_achievements_staff
    echo   5. dept_achievements_student
    echo   6. dept_about_images
    echo   7. dept_about_text
    echo.
) else (
    echo.
    echo ========================================
    echo ERROR: Failed to create tables
    echo ========================================
    echo Please check your MySQL credentials
    echo.
)

pause
