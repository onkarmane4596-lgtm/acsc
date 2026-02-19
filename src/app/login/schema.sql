-- Database Schema for Admin Authentication
-- NOTE: Passwords are stored in PLAIN TEXT as requested.

CREATE TABLE IF NOT EXISTS `admin` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE, -- Used as Username for Login
  `password` VARCHAR(255) NOT NULL,     -- Plain text password
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Example Data
-- INSERT INTO `admin` (`full_name`, `email`, `password`) 
-- VALUES ('Admin User', 'admin@nagthane.edu.in', 'admin123');
