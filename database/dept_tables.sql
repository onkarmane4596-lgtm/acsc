-- Department-specific tables for content management
-- Run this SQL file to create all required tables

-- 1. Research Advisory Committee Members
CREATE TABLE IF NOT EXISTS dept_research_advisory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  organization TEXT NOT NULL,
  designation VARCHAR(255) NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 2. Industrial Advisory Committee Members
CREATE TABLE IF NOT EXISTS dept_industrial_advisory (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  organization TEXT NOT NULL,
  designation VARCHAR(255) NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 3. Research Publications
CREATE TABLE IF NOT EXISTS dept_research_publications (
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
);

-- 4. Staff/Teacher Achievements
CREATE TABLE IF NOT EXISTS dept_achievements_staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  title TEXT NOT NULL,
  read_more_type ENUM('link', 'text') NOT NULL,
  read_more_value TEXT NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 5. Student Achievements
CREATE TABLE IF NOT EXISTS dept_achievements_student (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  title TEXT NOT NULL,
  read_more_type ENUM('link', 'text') NOT NULL,
  read_more_value TEXT NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 6. About Department Images
CREATE TABLE IF NOT EXISTS dept_about_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  image_path VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 7. About Department Text Content
CREATE TABLE IF NOT EXISTS dept_about_text (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);
