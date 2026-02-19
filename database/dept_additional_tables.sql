-- Additional Department-specific tables for remaining modules
-- Run this SQL file to create all 15 required tables

-- 1. Faculty Module
CREATE TABLE IF NOT EXISTS dept_faculty (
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
);

-- 2. Photo Gallery Module
CREATE TABLE IF NOT EXISTS dept_photo_gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_path VARCHAR(500) NOT NULL,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 3. Syllabus & Workload Module
CREATE TABLE IF NOT EXISTS dept_syllabus (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  program VARCHAR(255) NOT NULL,
  semester VARCHAR(50) NOT NULL,
  syllabus_pdf VARCHAR(500),
  workload_pdf VARCHAR(500),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 4. Skill Courses Module
CREATE TABLE IF NOT EXISTS dept_skill_courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  course_name VARCHAR(255) NOT NULL,
  duration VARCHAR(100),
  description TEXT,
  syllabus_pdf VARCHAR(500),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 5. Diploma Courses Module
CREATE TABLE IF NOT EXISTS dept_diploma_courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  course_name VARCHAR(255) NOT NULL,
  duration VARCHAR(100),
  eligibility TEXT,
  syllabus_pdf VARCHAR(500),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 6. Academic Calendar Module
CREATE TABLE IF NOT EXISTS dept_academic_calendar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  academic_year VARCHAR(50) NOT NULL,
  description TEXT,
  calendar_pdf VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 7. Ph.D Candidates Module
CREATE TABLE IF NOT EXISTS dept_phd_candidates (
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
);

-- 8. Workshops & Conferences Module
CREATE TABLE IF NOT EXISTS dept_workshops_conferences (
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
);

-- 9. Student Centric Activities Module
CREATE TABLE IF NOT EXISTS dept_student_activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  activity_name VARCHAR(255) NOT NULL,
  activity_date DATE NOT NULL,
  description TEXT,
  images TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 10. Extension & Best Practices Module
CREATE TABLE IF NOT EXISTS dept_extension_activities (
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
);

-- 11. MoU / Linkages Module
CREATE TABLE IF NOT EXISTS dept_mou_linkages (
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
);

-- 12. Placement Data Module
CREATE TABLE IF NOT EXISTS dept_placement_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dept_id INT NOT NULL,
  academic_year VARCHAR(50) NOT NULL,
  total_students INT NOT NULL,
  placed_count INT DEFAULT 0,
  higher_ed_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id) ON DELETE CASCADE
);

-- 13. Placed Students Module
CREATE TABLE IF NOT EXISTS dept_placed_students (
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
);
