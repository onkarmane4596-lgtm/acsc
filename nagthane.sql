-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 18, 2026 at 03:27 PM
-- Server version: 10.4.25-MariaDB
-- PHP Version: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `nagthane`
--

-- --------------------------------------------------------

--
-- Table structure for table `aaa_reports`
--

CREATE TABLE `aaa_reports` (
  `id` int(11) NOT NULL,
  `year` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `aaa_reports`
--

INSERT INTO `aaa_reports` (`id`, `year`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, '2026-2027', '/uploads/AAA Reports/pdf/1770988285548_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 07:40:32', '2026-02-13 07:41:25'),
(1, '2026-2027', '/uploads/AAA Reports/pdf/1770988285548_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:10:32', '2026-02-13 13:11:25');

-- --------------------------------------------------------

--
-- Table structure for table `academic_calendar`
--

CREATE TABLE `academic_calendar` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `academic_calendar`
--

INSERT INTO `academic_calendar` (`id`, `academic_year`, `title`, `pdf_url`, `created_at`, `updated_at`) VALUES
(1, '2025-26', 'Test11', '/uploads/academic-calendar/pdf/1770879231905_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 01:23:51', '2026-02-12 01:24:36'),
(1, '2025-26', 'Test11', '/uploads/academic-calendar/pdf/1770879231905_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 06:53:51', '2026-02-12 06:54:36'),
(1, '2025-26', 'Test11', '/uploads/academic-calendar/pdf/1770879231905_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 06:53:51', '2026-02-12 06:54:36');

-- --------------------------------------------------------

--
-- Table structure for table `activities`
--

CREATE TABLE `activities` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `activity_type` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `photo_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `activity_date` date NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activities`
--

INSERT INTO `activities` (`id`, `name`, `year`, `activity_type`, `photo_url`, `activity_date`, `author`, `created_at`, `updated_at`) VALUES
(2, 'Birth Ceromeny', '2026-2027', 'Cultural', '/uploads/activity/img/1771377568495_birth_ceromeny.jpg', '2026-02-18', 'Admin', '2026-02-18 01:19:29', '2026-02-18 01:19:29'),
(101, 'Prize Ceromenoy', '2026-2027', 'Cultural', '/uploads/activity/img/1771377514016_prize_ceromenoy.jpg', '2026-02-17', 'Admin', '2026-02-18 01:18:34', '2026-02-18 01:26:55');

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin`
--

INSERT INTO `admin` (`id`, `full_name`, `email`, `password`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'Admin@123.com', 'Admin@123', '2026-02-04 11:17:21', '2026-02-04 11:17:21'),
(1, 'Admin', 'Admin@123.com', 'Admin@123', '2026-02-04 16:47:21', '2026-02-04 16:47:21'),
(1, 'Admin', 'Admin@123.com', 'Admin@123', '2026-02-04 16:47:21', '2026-02-04 16:47:21'),
(1, 'Admin', 'Admin@123.com', 'Admin@123', '2026-02-04 16:47:21', '2026-02-04 16:47:21');

-- --------------------------------------------------------

--
-- Table structure for table `admin_users`
--

CREATE TABLE `admin_users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dept_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `role` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'staff',
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `permissions` text COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admin_users`
--

INSERT INTO `admin_users` (`id`, `name`, `phone`, `email`, `dept_name`, `role`, `password`, `permissions`, `created_at`, `updated_at`) VALUES
(1, 'Admin', '', 'admin@123', 'IT', 'admin', '$2b$10$D43HGEnb5ry9KCapsAMwMe8U3THaf48lg5K3KtV9ey/buO6lHQuPW', '[\"Dashboard\",\"File Manager\",\"Faculty\",\"Notices\",\"Event\",\"Announcements\",\"Gallery\",\"Popups\",\"Newspapers\",\"GR Reports\",\"Downloads\",\"Tenders\",\"Activities\",\"NIRF\",\"AQAR Documents\",\"Academic Calendar\",\"User Management\",\"ARIIA Report\",\"NAAC Docs\",\"NAAC Certificate\",\"DVV Documents\",\"FAQs\",\"Testimonials\",\"SSR Supporting document\",\"SSR Supporting Doc\",\"Home Slider\",\"Departments\",\"AAA Reports\",\"IQAC Minutes\",\"Audit & Certification\",\"Collaboration & Linkages\",\"AQAR Supporting Documents\"]', '2026-02-12 03:19:04', '2026-02-13 09:15:29'),
(3, 'Shubham Sutar', '7218287124', 'Shubhamsutar1182@gmail.com', 'ART', 'staff', '$2b$10$xI3X3w9JUkK324bI5TvEJ.dr/sn0HyGV6ZzCPfyRdswYVRUeqaFZK', '[\"Dashboard\",\"File Manager\",\"Faculty\",\"Notices\",\"Home Slider\",\"Departments\"]', '2026-02-12 07:47:16', '2026-02-13 03:09:24');

-- --------------------------------------------------------

--
-- Table structure for table `announcements`
--

CREATE TABLE `announcements` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` enum('Academic','General','Sports','Scholarship','Cultural','Fees','Workshop','Career') DEFAULT 'General',
  `image_path` varchar(255) DEFAULT NULL,
  `pdf_path` varchar(255) DEFAULT NULL,
  `author` varchar(100) DEFAULT NULL,
  `notice_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `announcements`
--

INSERT INTO `announcements` (`id`, `title`, `category`, `image_path`, `pdf_path`, `author`, `notice_date`, `created_at`, `updated_at`) VALUES
(2, 'OG ', 'General', '/uploads/announcements/1770817732532_1-removebg-preview.png', NULL, 'Admin', '2026-02-08', '2026-02-10 07:54:20', '2026-02-11 08:18:52'),
(2, 'OG ', 'General', '/uploads/announcements/1770817732532_1-removebg-preview.png', NULL, 'Admin', '2026-02-08', '2026-02-10 13:24:20', '2026-02-11 13:48:52'),
(2, 'OG ', 'General', '/uploads/announcements/1770817732532_1-removebg-preview.png', NULL, 'Admin', '2026-02-08', '2026-02-10 13:24:20', '2026-02-11 13:48:52'),
(2, 'OG ', 'General', '/uploads/announcements/1770817732532_1-removebg-preview.png', NULL, 'Admin', '2026-02-08', '2026-02-10 13:24:20', '2026-02-11 13:48:52'),
(2, 'OG ', 'General', '/uploads/announcements/1770817732532_1-removebg-preview.png', NULL, 'Admin', '2026-02-08', '2026-02-10 07:54:20', '2026-02-11 08:18:52');

-- --------------------------------------------------------

--
-- Table structure for table `aqar_documents`
--

CREATE TABLE `aqar_documents` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `aqar_documents`
--

INSERT INTO `aqar_documents` (`id`, `academic_year`, `title`, `pdf_url`, `created_at`, `updated_at`) VALUES
(1, '2025-26', 'Aqar 11', '/uploads/aqar/pdf/1770878366567_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 01:09:26', '2026-02-12 01:10:43'),
(1, '2025-26', 'Aqar 11', '/uploads/aqar/pdf/1770878366567_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 06:39:26', '2026-02-12 06:40:43'),
(1, '2025-26', 'Aqar 11', '/uploads/aqar/pdf/1770878366567_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 06:39:26', '2026-02-12 06:40:43'),
(1, '2025-26', 'Aqar 11', '/uploads/aqar/pdf/1770878366567_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 06:39:26', '2026-02-12 06:40:43'),
(1, '2025-26', 'Aqar 11', '/uploads/aqar/pdf/1770878366567_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 01:09:26', '2026-02-12 01:10:43');

-- --------------------------------------------------------

--
-- Table structure for table `aqar_supporting_docs`
--

CREATE TABLE `aqar_supporting_docs` (
  `id` int(11) NOT NULL,
  `year` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `criterion_title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `criteria_subpoint` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_no` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `aqar_supporting_docs`
--

INSERT INTO `aqar_supporting_docs` (`id`, `year`, `criterion_title`, `criteria_subpoint`, `metric_no`, `metric_description`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, '2026-2027', 'Critetrion 1: hello brother', '1.1.1', '1.1.1', 'hey bro  how are You? you want, you want.....!', '/uploads/AQAR-Support/pdf/1770999854874_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 10:54:14', '2026-02-13 10:54:14'),
(1, '2026-2027', 'Critetrion 1: hello brother', '1.1.1', '1.1.1', 'hey bro  how are You? you want, you want.....!', '/uploads/AQAR-Support/pdf/1770999854874_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 16:24:14', '2026-02-13 16:24:14'),
(1, '2026-2027', 'Critetrion 1: hello brother', '1.1.1', '1.1.1', 'hey bro  how are You? you want, you want.....!', '/uploads/AQAR-Support/pdf/1770999854874_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 16:24:14', '2026-02-13 16:24:14'),
(1, '2026-2027', 'Critetrion 1: hello brother', '1.1.1', '1.1.1', 'hey bro  how are You? you want, you want.....!', '/uploads/AQAR-Support/pdf/1770999854874_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 16:24:14', '2026-02-13 16:24:14'),
(1, '2026-2027', 'Critetrion 1: hello brother', '1.1.1', '1.1.1', 'hey bro  how are You? you want, you want.....!', '/uploads/AQAR-Support/pdf/1770999854874_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 10:54:14', '2026-02-13 10:54:14');

-- --------------------------------------------------------

--
-- Table structure for table `ariia_records`
--

CREATE TABLE `ariia_records` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ranking` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `report_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `ariia_records`
--

INSERT INTO `ariia_records` (`id`, `academic_year`, `ranking`, `report_url`, `created_at`, `updated_at`) VALUES
(2, '2024-25', '1', '/uploads/ariia/pdf/1770904136992_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 08:18:57', '2026-02-12 08:18:57'),
(2, '2024-25', '1', '/uploads/ariia/pdf/1770904136992_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 13:48:57', '2026-02-12 13:48:57'),
(2, '2024-25', '1', '/uploads/ariia/pdf/1770904136992_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 13:48:57', '2026-02-12 13:48:57'),
(2, '2024-25', '1', '/uploads/ariia/pdf/1770904136992_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 13:48:57', '2026-02-12 13:48:57'),
(2, '2024-25', '1', '/uploads/ariia/pdf/1770904136992_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 08:18:57', '2026-02-12 08:18:57');

-- --------------------------------------------------------

--
-- Table structure for table `audit_certification`
--

CREATE TABLE `audit_certification` (
  `id` int(11) NOT NULL,
  `category` enum('Audited Statements','ISO Certification','NIRF','AISHE','Academic Audit','Utilization Statements') COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `year` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `audit_certification`
--

INSERT INTO `audit_certification` (`id`, `category`, `title`, `year`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'Audited Statements', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991042236_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:22', '2026-02-13 08:27:22'),
(2, 'ISO Certification', '', '', '/uploads/Audit-Certification/pdf/1770991062715_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:42', '2026-02-13 08:27:42'),
(3, 'NIRF', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991077224_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:57', '2026-02-13 08:27:57'),
(4, 'Academic Audit', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991091427_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:28:11', '2026-02-13 08:28:11'),
(5, 'Utilization Statements', 'AAAAA1', '', '/uploads/Audit-Certification/pdf/1770991106121_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:28:26', '2026-02-13 08:28:26'),
(1, 'Audited Statements', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991042236_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:22', '2026-02-13 13:57:22'),
(2, 'ISO Certification', '', '', '/uploads/Audit-Certification/pdf/1770991062715_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:42', '2026-02-13 13:57:42'),
(3, 'NIRF', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991077224_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:57', '2026-02-13 13:57:57'),
(4, 'Academic Audit', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991091427_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:11', '2026-02-13 13:58:11'),
(5, 'Utilization Statements', 'AAAAA1', '', '/uploads/Audit-Certification/pdf/1770991106121_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:26', '2026-02-13 13:58:26'),
(1, 'Audited Statements', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991042236_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:22', '2026-02-13 13:57:22'),
(2, 'ISO Certification', '', '', '/uploads/Audit-Certification/pdf/1770991062715_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:42', '2026-02-13 13:57:42'),
(3, 'NIRF', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991077224_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:57', '2026-02-13 13:57:57'),
(4, 'Academic Audit', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991091427_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:11', '2026-02-13 13:58:11'),
(5, 'Utilization Statements', 'AAAAA1', '', '/uploads/Audit-Certification/pdf/1770991106121_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:26', '2026-02-13 13:58:26'),
(1, 'Audited Statements', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991042236_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:22', '2026-02-13 13:57:22'),
(2, 'ISO Certification', '', '', '/uploads/Audit-Certification/pdf/1770991062715_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:42', '2026-02-13 13:57:42'),
(3, 'NIRF', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991077224_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:57:57', '2026-02-13 13:57:57'),
(4, 'Academic Audit', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991091427_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:11', '2026-02-13 13:58:11'),
(5, 'Utilization Statements', 'AAAAA1', '', '/uploads/Audit-Certification/pdf/1770991106121_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 13:58:26', '2026-02-13 13:58:26'),
(1, 'Audited Statements', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991042236_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:22', '2026-02-13 08:27:22'),
(2, 'ISO Certification', '', '', '/uploads/Audit-Certification/pdf/1770991062715_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:42', '2026-02-13 08:27:42'),
(3, 'NIRF', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991077224_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:27:57', '2026-02-13 08:27:57'),
(4, 'Academic Audit', '', '2026-2027', '/uploads/Audit-Certification/pdf/1770991091427_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:28:11', '2026-02-13 08:28:11'),
(5, 'Utilization Statements', 'AAAAA1', '', '/uploads/Audit-Certification/pdf/1770991106121_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:28:26', '2026-02-13 08:28:26');

-- --------------------------------------------------------

--
-- Table structure for table `collaboration_linkages`
--

CREATE TABLE `collaboration_linkages` (
  `id` int(11) NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `period` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `collaboration_linkages`
--

INSERT INTO `collaboration_linkages` (`id`, `title`, `period`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'TechSarthi', '2025-2026', '/uploads/Collaboration/pdf/1770992275847_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:47:55', '2026-02-13 08:47:55'),
(1, 'TechSarthi', '2025-2026', '/uploads/Collaboration/pdf/1770992275847_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 14:17:55', '2026-02-13 14:17:55'),
(1, 'TechSarthi', '2025-2026', '/uploads/Collaboration/pdf/1770992275847_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 14:17:55', '2026-02-13 14:17:55'),
(1, 'TechSarthi', '2025-2026', '/uploads/Collaboration/pdf/1770992275847_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 14:17:55', '2026-02-13 14:17:55'),
(1, 'TechSarthi', '2025-2026', '/uploads/Collaboration/pdf/1770992275847_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 08:47:55', '2026-02-13 08:47:55');

-- --------------------------------------------------------

--
-- Table structure for table `course_syllabus`
--

CREATE TABLE `course_syllabus` (
  `id` int(11) NOT NULL,
  `sub_department_id` int(11) DEFAULT NULL,
  `year` enum('First Year','Second Year','Third Year','Fourth Year') NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `file` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `course_syllabus`
--

INSERT INTO `course_syllabus` (`id`, `sub_department_id`, `year`, `title`, `file`, `created_at`) VALUES
(2, 2, 'First Year', NULL, '/uploads/syllabus/1767591869571-25-June-2025-Evening-Shift-Paper-1-Question-Paper (1).pdf', '2026-01-05 00:14:29'),
(3, NULL, 'First Year', NULL, '/uploads/syllabus/1767773327821-GDA_0001_compressed.pdf', '2026-01-07 02:38:47'),
(4, NULL, 'First Year', NULL, '/uploads/syllabus/1767773354950-Dist.-ad.pdf', '2026-01-07 02:39:14'),
(5, NULL, 'Second Year', NULL, '/uploads/syllabus/1767773607950-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 02:43:27'),
(6, 6, 'First Year', NULL, '/uploads/syllabus/1767774225737-11.-ISO-Certificate.pdf', '2026-01-07 02:53:45'),
(7, 6, 'Second Year', NULL, '/uploads/syllabus/1767774242265-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 02:54:02'),
(8, NULL, 'First Year', NULL, '/uploads/syllabus/1767774311167-UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf', '2026-01-07 02:55:11'),
(2, 2, 'First Year', NULL, '/uploads/syllabus/1767591869571-25-June-2025-Evening-Shift-Paper-1-Question-Paper (1).pdf', '2026-01-05 05:44:29'),
(3, NULL, 'First Year', NULL, '/uploads/syllabus/1767773327821-GDA_0001_compressed.pdf', '2026-01-07 08:08:47'),
(4, NULL, 'First Year', NULL, '/uploads/syllabus/1767773354950-Dist.-ad.pdf', '2026-01-07 08:09:14'),
(5, NULL, 'Second Year', NULL, '/uploads/syllabus/1767773607950-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:13:27'),
(6, 6, 'First Year', NULL, '/uploads/syllabus/1767774225737-11.-ISO-Certificate.pdf', '2026-01-07 08:23:45'),
(7, 6, 'Second Year', NULL, '/uploads/syllabus/1767774242265-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:24:02'),
(8, NULL, 'First Year', NULL, '/uploads/syllabus/1767774311167-UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf', '2026-01-07 08:25:11'),
(2, 2, 'First Year', NULL, '/uploads/syllabus/1767591869571-25-June-2025-Evening-Shift-Paper-1-Question-Paper (1).pdf', '2026-01-05 05:44:29'),
(3, NULL, 'First Year', NULL, '/uploads/syllabus/1767773327821-GDA_0001_compressed.pdf', '2026-01-07 08:08:47'),
(4, NULL, 'First Year', NULL, '/uploads/syllabus/1767773354950-Dist.-ad.pdf', '2026-01-07 08:09:14'),
(5, NULL, 'Second Year', NULL, '/uploads/syllabus/1767773607950-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:13:27'),
(6, 6, 'First Year', NULL, '/uploads/syllabus/1767774225737-11.-ISO-Certificate.pdf', '2026-01-07 08:23:45'),
(7, 6, 'Second Year', NULL, '/uploads/syllabus/1767774242265-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:24:02'),
(8, NULL, 'First Year', NULL, '/uploads/syllabus/1767774311167-UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf', '2026-01-07 08:25:11'),
(2, 2, 'First Year', NULL, '/uploads/syllabus/1767591869571-25-June-2025-Evening-Shift-Paper-1-Question-Paper (1).pdf', '2026-01-05 05:44:29'),
(3, NULL, 'First Year', NULL, '/uploads/syllabus/1767773327821-GDA_0001_compressed.pdf', '2026-01-07 08:08:47'),
(4, NULL, 'First Year', NULL, '/uploads/syllabus/1767773354950-Dist.-ad.pdf', '2026-01-07 08:09:14'),
(5, NULL, 'Second Year', NULL, '/uploads/syllabus/1767773607950-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:13:27'),
(6, 6, 'First Year', NULL, '/uploads/syllabus/1767774225737-11.-ISO-Certificate.pdf', '2026-01-07 08:23:45'),
(7, 6, 'Second Year', NULL, '/uploads/syllabus/1767774242265-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 08:24:02'),
(8, NULL, 'First Year', NULL, '/uploads/syllabus/1767774311167-UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf', '2026-01-07 08:25:11'),
(2, 2, 'First Year', NULL, '/uploads/syllabus/1767591869571-25-June-2025-Evening-Shift-Paper-1-Question-Paper (1).pdf', '2026-01-05 00:14:29'),
(3, NULL, 'First Year', NULL, '/uploads/syllabus/1767773327821-GDA_0001_compressed.pdf', '2026-01-07 02:38:47'),
(4, NULL, 'First Year', NULL, '/uploads/syllabus/1767773354950-Dist.-ad.pdf', '2026-01-07 02:39:14'),
(5, NULL, 'Second Year', NULL, '/uploads/syllabus/1767773607950-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 02:43:27'),
(6, 6, 'First Year', NULL, '/uploads/syllabus/1767774225737-11.-ISO-Certificate.pdf', '2026-01-07 02:53:45'),
(7, 6, 'Second Year', NULL, '/uploads/syllabus/1767774242265-SUK-Academic-Audit-2020-21-Certificate_0001.pdf', '2026-01-07 02:54:02'),
(8, NULL, 'First Year', NULL, '/uploads/syllabus/1767774311167-UGCs-IQAC-Grant-under-XII-Plan_0001_compressed.pdf', '2026-01-07 02:55:11');

-- --------------------------------------------------------

--
-- Table structure for table `department`
--

CREATE TABLE `department` (
  `dept_id` int(11) NOT NULL,
  `depart_name` varchar(255) NOT NULL,
  `dept_type` varchar(100) DEFAULT NULL,
  `user_name` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_date` datetime DEFAULT current_timestamp(),
  `has_sub_departments` tinyint(1) DEFAULT 0,
  `slug` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `department`
--

INSERT INTO `department` (`dept_id`, `depart_name`, `dept_type`, `user_name`, `password`, `created_date`, `has_sub_departments`, `slug`) VALUES
(1, 'Botony', 'Science', 'bot@acscn.ac.in', '$2a$12$u2KCWkjcZ.JQj0f/58iuB.fEFL4AgiAAvHeiXJqYuY2RAjhEAFTsm', '0000-00-00 00:00:00', 0, ''),
(2, 'Chemistry ', 'Science', '', '', '0000-00-00 00:00:00', 0, ''),
(3, 'Commerce', 'Commerce', '', '', '0000-00-00 00:00:00', 0, ''),
(4, 'Computer Science', 'Science', '', '', '0000-00-00 00:00:00', 0, ''),
(5, 'Economics', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(6, 'English', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(7, 'Geography', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(8, 'Hindi', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(9, 'History', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(10, 'Marathi', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(11, 'Physics', 'Science', '', '', '0000-00-00 00:00:00', 0, ''),
(12, 'Political Science', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(13, 'Sociology', 'Arts', '', '', '0000-00-00 00:00:00', 0, ''),
(14, 'Zoology', 'Science', '', '', '0000-00-00 00:00:00', 0, '');

-- --------------------------------------------------------

--
-- Table structure for table `dept_about_images`
--

CREATE TABLE `dept_about_images` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `image_path` varchar(500) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `dept_about_images`
--

INSERT INTO `dept_about_images` (`id`, `dept_id`, `image_path`, `created_at`) VALUES
(1, 1, '/uploads/about/1_1770948109271_zahxhl.jpg', '2026-02-13 02:01:49');

-- --------------------------------------------------------

--
-- Table structure for table `dept_about_text`
--

CREATE TABLE `dept_about_text` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_academic_calendar`
--

CREATE TABLE `dept_academic_calendar` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `academic_year` varchar(50) NOT NULL,
  `description` text DEFAULT NULL,
  `calendar_pdf` varchar(500) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_achievements_staff`
--

CREATE TABLE `dept_achievements_staff` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `title` text NOT NULL,
  `read_more_type` enum('link','text') NOT NULL,
  `read_more_value` text NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_achievements_student`
--

CREATE TABLE `dept_achievements_student` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `title` text NOT NULL,
  `read_more_type` enum('link','text') NOT NULL,
  `read_more_value` text NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_diploma_courses`
--

CREATE TABLE `dept_diploma_courses` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `course_name` varchar(255) NOT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `eligibility` text DEFAULT NULL,
  `syllabus_pdf` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_extension_activities`
--

CREATE TABLE `dept_extension_activities` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `activity_name` varchar(255) NOT NULL,
  `activity_date` date NOT NULL,
  `description` text DEFAULT NULL,
  `impact` text DEFAULT NULL,
  `images` text DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_faculty`
--

CREATE TABLE `dept_faculty` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `designation` varchar(255) NOT NULL,
  `qualification` text DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `image_path` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `dept_faculty`
--

INSERT INTO `dept_faculty` (`id`, `dept_id`, `name`, `designation`, `qualification`, `email`, `phone`, `image_path`, `display_order`, `created_at`) VALUES
(1, 1, 'Mr.Botony', 'Assit.Professor', 'M.S, Ph.D in Botony, Set, Net, 12th', 'botony@123.com', '9999999999', '/uploads/faculty/1770973710002_WhatsApp_Image_2025-07-10_at_3.14.03_PM.jpeg', 1, '2026-02-13 03:38:30');

-- --------------------------------------------------------

--
-- Table structure for table `dept_industrial_advisory`
--

CREATE TABLE `dept_industrial_advisory` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `organization` text NOT NULL,
  `designation` varchar(255) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_mou_linkages`
--

CREATE TABLE `dept_mou_linkages` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `organization_name` varchar(255) NOT NULL,
  `mou_type` varchar(100) DEFAULT NULL,
  `signing_date` date NOT NULL,
  `validity_period` varchar(100) DEFAULT NULL,
  `document_pdf` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_phd_candidates`
--

CREATE TABLE `dept_phd_candidates` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `guide_name` varchar(255) NOT NULL,
  `topic` text NOT NULL,
  `registration_date` date DEFAULT NULL,
  `status` enum('ongoing','completed') DEFAULT 'ongoing',
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_photo_gallery`
--

CREATE TABLE `dept_photo_gallery` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `image_path` varchar(500) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_placed_students`
--

CREATE TABLE `dept_placed_students` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `package` varchar(100) DEFAULT NULL,
  `year` varchar(50) NOT NULL,
  `image_path` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_placement_data`
--

CREATE TABLE `dept_placement_data` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `academic_year` varchar(50) NOT NULL,
  `total_students` int(11) NOT NULL,
  `placed_count` int(11) DEFAULT 0,
  `higher_ed_count` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_research_advisory`
--

CREATE TABLE `dept_research_advisory` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `organization` text NOT NULL,
  `designation` varchar(255) NOT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_research_publications`
--

CREATE TABLE `dept_research_publications` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `title` text NOT NULL,
  `journal` varchar(255) NOT NULL,
  `authors` text NOT NULL,
  `year` int(11) NOT NULL,
  `link_type` enum('url','pdf') NOT NULL,
  `link_url` text DEFAULT NULL,
  `pdf_path` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_skill_courses`
--

CREATE TABLE `dept_skill_courses` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `course_name` varchar(255) NOT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `syllabus_pdf` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_student_activities`
--

CREATE TABLE `dept_student_activities` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `activity_name` varchar(255) NOT NULL,
  `activity_date` date NOT NULL,
  `description` text DEFAULT NULL,
  `images` text DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_syllabus`
--

CREATE TABLE `dept_syllabus` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `program` varchar(255) NOT NULL,
  `semester` varchar(50) NOT NULL,
  `syllabus_pdf` varchar(500) DEFAULT NULL,
  `workload_pdf` varchar(500) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `dept_workshops_conferences`
--

CREATE TABLE `dept_workshops_conferences` (
  `id` int(11) NOT NULL,
  `dept_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `type` enum('workshop','conference') NOT NULL,
  `event_date` date NOT NULL,
  `venue` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `images` text DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `downloads`
--

CREATE TABLE `downloads` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `downloads`
--

INSERT INTO `downloads` (`id`, `name`, `file_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'College Committee', '/uploads/download/pdf/1771259528194_ACSCN-Committee-2024-25.pdf', 'Admin', '2026-02-16 16:32:08', '2026-02-16 16:32:08');

-- --------------------------------------------------------

--
-- Table structure for table `dvv_docs`
--

CREATE TABLE `dvv_docs` (
  `id` int(11) NOT NULL,
  `criteria` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subpoint` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_no` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `document_path` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `dvv_docs`
--

INSERT INTO `dvv_docs` (`id`, `criteria`, `subpoint`, `metric_no`, `metric_name`, `document_path`, `created_at`, `updated_at`) VALUES
(1, 'CRITERION 2: Faculty Resources', '11111', '10', 'hi', '/uploads/dvv-documents/1770909831655_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 09:53:51', '2026-02-12 09:57:12');

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` enum('Academic','General','Sports','Scholarship','Cultural','Fees','Workshop','Career') DEFAULT 'General',
  `image_path` varchar(255) DEFAULT NULL,
  `pdf_path` varchar(255) DEFAULT NULL,
  `author` varchar(100) DEFAULT NULL,
  `event_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `title`, `category`, `image_path`, `pdf_path`, `author`, `event_date`, `created_at`, `updated_at`) VALUES
(1, 'International Conference 2026', 'General', NULL, '/uploads/events/1771253132493_SampleAuthorizationletter.pdf', 'Admin', '2026-02-16', '2026-02-16 14:45:32', '2026-02-16 14:45:32');

-- --------------------------------------------------------

--
-- Table structure for table `faqs`
--

CREATE TABLE `faqs` (
  `id` int(11) NOT NULL,
  `question` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `answer` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `feedback_alumni`
--

CREATE TABLE `feedback_alumni` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL DEFAULT '2024-25',
  `full_name` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `occupation` varchar(255) NOT NULL,
  `designation` varchar(255) NOT NULL,
  `year_of_passing` varchar(20) NOT NULL,
  `department` varchar(100) NOT NULL,
  `q1_curriculum_design` varchar(50) DEFAULT NULL,
  `q2_global_competence` varchar(50) DEFAULT NULL,
  `q3_employability` varchar(50) DEFAULT NULL,
  `q4_syllabus_revision` varchar(50) DEFAULT NULL,
  `q5_knowledge_base` varchar(50) DEFAULT NULL,
  `q6_entrepreneurship` varchar(50) DEFAULT NULL,
  `q7_implementation_plans` varchar(50) DEFAULT NULL,
  `q8_regional_needs` varchar(50) DEFAULT NULL,
  `q9_content_depth` varchar(50) DEFAULT NULL,
  `q10_overall_opinion` varchar(50) DEFAULT NULL,
  `suggestions` text DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `feedback_employers`
--

CREATE TABLE `feedback_employers` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL DEFAULT '2024-25',
  `employer_name` varchar(255) NOT NULL,
  `designation` varchar(255) NOT NULL,
  `organization` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `q1_knowledge_base` varchar(50) DEFAULT NULL,
  `q2_relevant_skills` varchar(50) DEFAULT NULL,
  `q3_innovative_thinking` varchar(50) DEFAULT NULL,
  `q4_relevant_technology` varchar(50) DEFAULT NULL,
  `q5_emphasis_on_values` varchar(50) DEFAULT NULL,
  `q6_professional_ethics` varchar(50) DEFAULT NULL,
  `q7_competency_level` varchar(50) DEFAULT NULL,
  `q8_organizational_contribution` varchar(50) DEFAULT NULL,
  `suggestions` text DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `feedback_links`
--

CREATE TABLE `feedback_links` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `url` text NOT NULL,
  `year` varchar(20) NOT NULL,
  `type` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `feedback_links`
--

INSERT INTO `feedback_links` (`id`, `title`, `url`, `year`, `type`, `created_at`) VALUES
(1, 'Students Feedback on Curriculum', 'https://forms.gle/heVgAtKwJQCxaeZM6', '2023-24', 'Students', '2026-02-14 01:40:11'),
(2, 'Feedback from Students about College', 'https://forms.gle/TzF6AKmq9A5Lt9Hs6', '2023-24', 'Students', '2026-02-14 01:40:11'),
(3, 'Teachers Feedback on Curriculum & College', 'https://forms.gle/fyMHfYGAA dXW796DA', '2023-24', 'Teachers', '2026-02-14 01:40:11'),
(4, 'Alumni Feedback on Curriculum', 'https://forms.gle/7t7g5j3LwY2S4m8XA', '2023-24', 'Alumni', '2026-02-14 01:40:11'),
(5, 'Employers’ Feedback on Curriculum', 'https://forms.gle/d6JJUAh3EQirAVwZ9', '2023-24', 'Employers', '2026-02-14 01:40:11'),
(6, 'Student Feedback on Curriculum (Internal)', '/FEEDBACK/Student-Curriculum-Feedback', '2024-25', 'Students', '2026-02-14 01:50:39'),
(7, 'Student Feedback on College 2024-25', '/FEEDBACK/Students-College', '2024-25', 'Student', '2026-02-14 02:43:12'),
(8, 'Teachers about Curriculum and College 2024-25', '/FEEDBACK/Teachers', '2024-25', 'Teacher', '2026-02-14 02:48:44'),
(9, 'Alumni Feedback on Curriculum', '/FEEDBACK/Alumni', '2024-25', 'General', '2026-02-14 05:10:00'),
(10, 'Employers Feedback on Curriculum', '/FEEDBACK/Employers', '2024-25', 'Employers', '2026-02-14 07:37:52');

-- --------------------------------------------------------

--
-- Table structure for table `feedback_students_college`
--

CREATE TABLE `feedback_students_college` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL DEFAULT '2024-25',
  `email` varchar(255) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `contact_no` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `class_name` varchar(50) NOT NULL,
  `prn_number` varchar(50) DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL,
  `q1_office_staff` varchar(50) DEFAULT NULL,
  `q2_library_staff` varchar(50) DEFAULT NULL,
  `q3_online_resources` varchar(50) DEFAULT NULL,
  `q4_internet_facility` varchar(50) DEFAULT NULL,
  `q5_prescribed_books` varchar(50) DEFAULT NULL,
  `q6_results_display` varchar(50) DEFAULT NULL,
  `q7_common_rooms` varchar(50) DEFAULT NULL,
  `q8_toilets_clean` varchar(50) DEFAULT NULL,
  `q9_classrooms_clean` varchar(50) DEFAULT NULL,
  `q10_green_campus` varchar(50) DEFAULT NULL,
  `q11_drinking_water` varchar(50) DEFAULT NULL,
  `q12_disabled_access` varchar(50) DEFAULT NULL,
  `q13_placement_cell` varchar(50) DEFAULT NULL,
  `q14_grievance_cell` varchar(50) DEFAULT NULL,
  `q15_computer_lab` varchar(50) DEFAULT NULL,
  `suggestions` text DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `feedback_student_curriculum`
--

CREATE TABLE `feedback_student_curriculum` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL,
  `email` varchar(255) NOT NULL,
  `student_name` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `address` text NOT NULL,
  `class_name` varchar(50) NOT NULL,
  `prn_number` varchar(50) DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL,
  `q1_syllabus_completion` varchar(50) NOT NULL,
  `q2_employment_usefulness` varchar(50) NOT NULL,
  `q3_personality_development` varchar(50) NOT NULL,
  `q4_global_competency` varchar(50) NOT NULL,
  `q5_social_responsibility` varchar(50) NOT NULL,
  `q6_gender_equity` varchar(50) NOT NULL,
  `q7_elective_flexibility` varchar(50) NOT NULL,
  `q8_higher_studies` varchar(50) NOT NULL,
  `q9_action_plans` varchar(50) NOT NULL,
  `q10_regional_needs` varchar(50) NOT NULL,
  `suggestions` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `feedback_teachers`
--

CREATE TABLE `feedback_teachers` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) NOT NULL DEFAULT '2024-25',
  `full_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mobile` varchar(20) NOT NULL,
  `department` varchar(100) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `subject` varchar(100) NOT NULL,
  `experience_years` varchar(50) DEFAULT NULL,
  `q1_theory_application_balance` varchar(50) DEFAULT NULL,
  `q2_course_outcomes_understood` varchar(50) DEFAULT NULL,
  `q3_objectives_defined` varchar(50) DEFAULT NULL,
  `q4_employment_orientation` varchar(50) DEFAULT NULL,
  `q5_cross_cutting_issues` varchar(50) DEFAULT NULL,
  `q6_increased_interest` varchar(50) DEFAULT NULL,
  `q7_research_possibilities` varchar(50) DEFAULT NULL,
  `q8_global_competency_ict` varchar(50) DEFAULT NULL,
  `q9_needs_of_society` varchar(50) DEFAULT NULL,
  `q10_academic_flexibility` varchar(50) DEFAULT NULL,
  `q11_admin_friendly` varchar(50) DEFAULT NULL,
  `q12_library_books` varchar(50) DEFAULT NULL,
  `q13_conducive_environment` varchar(50) DEFAULT NULL,
  `q14_skill_upgrade_opps` varchar(50) DEFAULT NULL,
  `q15_ict_facilities` varchar(50) DEFAULT NULL,
  `suggestions` text DEFAULT NULL,
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `gallery`
--

CREATE TABLE `gallery` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `academic_year` varchar(20) NOT NULL,
  `event_name` varchar(255) NOT NULL,
  `image_path` varchar(255) NOT NULL,
  `author` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `gallery`
--

INSERT INTO `gallery` (`id`, `title`, `academic_year`, `event_name`, `image_path`, `author`, `created_at`, `updated_at`) VALUES
(1, '', '2026-2027', 'Republic Day', '/uploads/photo_gallery/img/1770819243979_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 'Admin', '2026-02-10 08:46:39', '2026-02-11 08:44:03'),
(1, '', '2026-2027', 'Republic Day', '/uploads/photo_gallery/img/1770819243979_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 'Admin', '2026-02-10 08:46:39', '2026-02-11 08:44:03');

-- --------------------------------------------------------

--
-- Table structure for table `gr_reports`
--

CREATE TABLE `gr_reports` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `gr_reports`
--

INSERT INTO `gr_reports` (`id`, `name`, `year`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'Rhg', '2026-2027', '/uploads/Gr Reports/pdf/1770823833523_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-11 10:00:33', '2026-02-11 10:00:33'),
(1, 'Rhg', '2026-2027', '/uploads/Gr Reports/pdf/1770823833523_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-11 10:00:33', '2026-02-11 10:00:33');

-- --------------------------------------------------------

--
-- Table structure for table `home_slider`
--

CREATE TABLE `home_slider` (
  `id` int(11) NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_path` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `home_slider`
--

INSERT INTO `home_slider` (`id`, `title`, `image_path`, `author`, `created_at`, `updated_at`) VALUES
(4, '', '/uploads/home page sider/img/1771172313939_2.jpg', 'Admin', '2026-02-15 16:18:34', '2026-02-15 16:18:34'),
(5, '', '/uploads/home page sider/img/1771172651403_1.jpg', 'Admin', '2026-02-15 16:24:11', '2026-02-15 16:24:11'),
(6, '', '/uploads/home page sider/img/1771172698891_3.jpg', 'Admin', '2026-02-15 16:24:58', '2026-02-15 16:24:58'),
(7, '', '/uploads/home page sider/img/1771172713106_4.jpg', 'Admin', '2026-02-15 16:25:13', '2026-02-15 16:25:13'),
(8, '', '/uploads/home page sider/img/1771172730985_5.jpg', 'Admin', '2026-02-15 16:25:31', '2026-02-15 16:25:31'),
(9, '', '/uploads/home page sider/img/1771424481179_news1.png', 'Admin', '2026-02-18 14:21:21', '2026-02-18 14:21:21');

-- --------------------------------------------------------

--
-- Table structure for table `iqac_alerts`
--

CREATE TABLE `iqac_alerts` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `iqac_alerts`
--

INSERT INTO `iqac_alerts` (`id`, `title`, `description`, `department`, `url`, `is_read`, `created_at`) VALUES
(1, 'New NAAC Guidelines', 'Please review the new guidelines for 2026.', 'IQAC', '/admin/naac-docs', 1, '2026-02-15 12:25:11'),
(2, 'Pending AQAR Submission', 'AQAR for 2025 is pending submission.', 'Administration', '/admin/aqar-documents', 1, '2026-02-15 12:25:11'),
(3, 'New Faculty Registered', 'Dr. Smith has joined the Chemistry dept.', 'HR', '/admin/faculty', 1, '2026-02-15 12:25:11');

-- --------------------------------------------------------

--
-- Table structure for table `iqac_minutes`
--

CREATE TABLE `iqac_minutes` (
  `id` int(11) NOT NULL,
  `type` enum('Minutes of IQAC','Action Taken Reports') COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `iqac_minutes`
--

INSERT INTO `iqac_minutes` (`id`, `type`, `year`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'Action Taken Reports', '2025-2026', '/uploads/IQAC Minutes/pdf/1770989141131_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 07:55:41', '2026-02-13 07:59:30'),
(1, 'Action Taken Reports', '2025-2026', '/uploads/IQAC Minutes/pdf/1770989141131_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-13 07:55:41', '2026-02-13 07:59:30');

-- --------------------------------------------------------

--
-- Table structure for table `naac_certificates`
--

CREATE TABLE `naac_certificates` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `naac_docs`
--

CREATE TABLE `naac_docs` (
  `id` int(11) NOT NULL,
  `criteria` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subpoint` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_no` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `metric_name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `naac_docs`
--

INSERT INTO `naac_docs` (`id`, `criteria`, `subpoint`, `metric_no`, `metric_name`, `file_url`, `created_at`, `updated_at`) VALUES
(1, 'CRITERION 2', '11111', '10', 'hi', '/uploads/naac/docs/1770915145406_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 11:22:25', '2026-02-12 11:22:25');

-- --------------------------------------------------------

--
-- Table structure for table `newspapers`
--

CREATE TABLE `newspapers` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `news_date` date NOT NULL,
  `file_path` varchar(255) NOT NULL,
  `file_type` enum('image','pdf') NOT NULL,
  `author` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `newspapers`
--

INSERT INTO `newspapers` (`id`, `title`, `news_date`, `file_path`, `file_type`, `author`, `created_at`, `updated_at`) VALUES
(1, 'नागठाणे महाविद्यालयात पंडित दीनदयाळ उपाध्याय रोजगार मेळावा उत्साहात संपन्न  ', '2026-02-17', '/uploads/newspaper/img/1771296967779_news1.png', 'image', 'Admin', '2026-02-17 02:56:07', '2026-02-17 02:56:07'),
(2, 'युवकांचे प्रेरणास्थान : श्री स्वामी विवेकानंद ', '2026-02-17', '/uploads/newspaper/img/1771297071912_news2.png', 'image', 'Admin', '2026-02-17 02:57:51', '2026-02-17 02:57:51');

-- --------------------------------------------------------

--
-- Table structure for table `nirf_records`
--

CREATE TABLE `nirf_records` (
  `id` int(11) NOT NULL,
  `academic_year` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ranking` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `report_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `nirf_records`
--

INSERT INTO `nirf_records` (`id`, `academic_year`, `ranking`, `report_url`, `created_at`, `updated_at`) VALUES
(1, '2025-26', '2', '/uploads/nirf/pdf/1770876557568_Business_Analyst_Roadmap_Product_Company.pdf', '2026-02-12 00:39:17', '2026-02-12 00:51:23');

-- --------------------------------------------------------

--
-- Table structure for table `notices`
--

CREATE TABLE `notices` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` enum('Academic','General','Sports','Scholarship','Cultural','Fees','Workshop') DEFAULT 'General',
  `image_path` varchar(255) DEFAULT NULL,
  `pdf_path` varchar(255) DEFAULT NULL,
  `author` varchar(100) DEFAULT NULL,
  `notice_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `notices`
--

INSERT INTO `notices` (`id`, `title`, `category`, `image_path`, `pdf_path`, `author`, `notice_date`, `created_at`) VALUES
(2, 'sports starts', 'Sports', '/uploads/notices/1770655085673_images_(7).png', NULL, 'Admin', '2026-02-09', '2026-02-09 11:08:05'),
(3, 'Latest news', 'Scholarship', '/uploads/notices/1770815878714_Screenshot-2025-05-23-at-3-31-31-PM.png', NULL, 'Admin', '2026-02-10', '2026-02-11 07:44:14'),
(4, 'hero', 'Cultural', '/uploads/notices/1770816033368_WhatsApp_Image_2025-07-28_at_8.03.31_PM_(2).jpeg', NULL, 'Admin', '2026-02-11', '2026-02-11 07:50:33'),
(2, 'sports starts', 'Sports', '/uploads/notices/1770655085673_images_(7).png', NULL, 'Admin', '2026-02-09', '2026-02-09 11:08:05'),
(3, 'Latest news', 'Scholarship', '/uploads/notices/1770815878714_Screenshot-2025-05-23-at-3-31-31-PM.png', NULL, 'Admin', '2026-02-10', '2026-02-11 07:44:14'),
(4, 'hero', 'Cultural', '/uploads/notices/1770816033368_WhatsApp_Image_2025-07-28_at_8.03.31_PM_(2).jpeg', NULL, 'Admin', '2026-02-11', '2026-02-11 07:50:33'),
(2, 'sports starts', 'Sports', '/uploads/notices/1770655085673_images_(7).png', NULL, 'Admin', '2026-02-09', '2026-02-09 11:08:05'),
(3, 'Latest news', 'Scholarship', '/uploads/notices/1770815878714_Screenshot-2025-05-23-at-3-31-31-PM.png', NULL, 'Admin', '2026-02-10', '2026-02-11 07:44:14'),
(4, 'hero', 'Cultural', '/uploads/notices/1770816033368_WhatsApp_Image_2025-07-28_at_8.03.31_PM_(2).jpeg', NULL, 'Admin', '2026-02-11', '2026-02-11 07:50:33');

-- --------------------------------------------------------

--
-- Table structure for table `popups`
--

CREATE TABLE `popups` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `image_path` varchar(255) NOT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `author` varchar(100) DEFAULT 'Admin',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `popups`
--

INSERT INTO `popups` (`id`, `title`, `image_path`, `is_active`, `author`, `created_at`, `updated_at`) VALUES
(1, 'Game Maker', '/uploads/pop/img/1770734797359_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 0, 'Admin', '2026-02-10 09:16:37', '2026-02-11 08:58:39'),
(2, 'Job Guarantee', '/uploads/pop/img/1770820869037_images_(7).png', 1, 'Admin', '2026-02-11 09:11:09', '2026-02-11 09:12:44'),
(1, 'Game Maker', '/uploads/pop/img/1770734797359_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 0, 'Admin', '2026-02-10 09:16:37', '2026-02-11 08:58:39'),
(2, 'Job Guarantee', '/uploads/pop/img/1770820869037_images_(7).png', 1, 'Admin', '2026-02-11 09:11:09', '2026-02-11 09:12:44'),
(1, 'Game Maker', '/uploads/pop/img/1770734797359_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 0, 'Admin', '2026-02-10 09:16:37', '2026-02-11 08:58:39'),
(2, 'Job Guarantee', '/uploads/pop/img/1770820869037_images_(7).png', 1, 'Admin', '2026-02-11 09:11:09', '2026-02-11 09:12:44'),
(1, 'Game Maker', '/uploads/pop/img/1770734797359_WhatsApp Image 2025-07-10 at 3.14.03 PM.jpeg', 0, 'Admin', '2026-02-10 09:16:37', '2026-02-11 08:58:39'),
(2, 'Job Guarantee', '/uploads/pop/img/1770820869037_images_(7).png', 1, 'Admin', '2026-02-11 09:11:09', '2026-02-11 09:12:44');

-- --------------------------------------------------------

--
-- Table structure for table `sub_departments`
--

CREATE TABLE `sub_departments` (
  `id` int(11) NOT NULL,
  `department_id` int(11) DEFAULT NULL,
  `name` varchar(100) DEFAULT NULL,
  `slug` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `sub_departments`
--

INSERT INTO `sub_departments` (`id`, `department_id`, `name`, `slug`) VALUES
(0, 1, 'jdfj', 'jdfj'),
(1, 1, 'Marathi', 'arts-marathi'),
(2, 1, 'Hindi', 'arts-hindi'),
(3, 1, 'History', 'arts-history'),
(4, 3, 'Physics', 'science-physics'),
(5, 3, 'Chemistry', 'science-chemistry'),
(6, 1, 'geography', 'geography'),
(0, 1, 'jdfj', 'jdfj'),
(1, 1, 'Marathi', 'arts-marathi'),
(2, 1, 'Hindi', 'arts-hindi'),
(3, 1, 'History', 'arts-history'),
(4, 3, 'Physics', 'science-physics'),
(5, 3, 'Chemistry', 'science-chemistry'),
(6, 1, 'geography', 'geography'),
(0, 1, 'jdfj', 'jdfj'),
(1, 1, 'Marathi', 'arts-marathi'),
(2, 1, 'Hindi', 'arts-hindi'),
(3, 1, 'History', 'arts-history'),
(4, 3, 'Physics', 'science-physics'),
(5, 3, 'Chemistry', 'science-chemistry'),
(6, 1, 'geography', 'geography'),
(0, 1, 'jdfj', 'jdfj'),
(1, 1, 'Marathi', 'arts-marathi'),
(2, 1, 'Hindi', 'arts-hindi'),
(3, 1, 'History', 'arts-history'),
(4, 3, 'Physics', 'science-physics'),
(5, 3, 'Chemistry', 'science-chemistry'),
(6, 1, 'geography', 'geography');

-- --------------------------------------------------------

--
-- Table structure for table `tenders`
--

CREATE TABLE `tenders` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `year` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `pdf_url` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `author` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tenders`
--

INSERT INTO `tenders` (`id`, `name`, `year`, `start_date`, `end_date`, `pdf_url`, `author`, `created_at`, `updated_at`) VALUES
(1, 'Construction 2', '2025-2026', '2026-02-11', '2026-02-13', '/uploads/Tenders/2025-2026/1770826592905_Business_Analyst_Roadmap_Product_Company.pdf', 'Admin', '2026-02-11 10:46:32', '2026-02-11 10:49:13');

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `designation` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `name`, `designation`, `message`, `image_url`, `created_at`, `updated_at`) VALUES
(1, 'Rajesh', 'Assistant Professor', 'e college atmosphere is welcoming and inclusive. The faculty members are approachable and always ready to help. The various extracurricular activities and cultural events made my college life memorable and enriching.”\r\n\r\nInclusive and supportive environment', '/uploads/testimonials/1771382624602_favicon.ico', '2026-02-18 02:43:44', '2026-02-18 02:43:44'),
(2, 'Shubhs', 'Member', 'y experience at Arts, Commerce and Science College was exceptional. The practical learning approach and industry connections prepared me well for my career. The placement cell provided excellent opportunities, and I\'m now working with a leading firm.”\r\n\r\nGreat placement opportunities', '/uploads/testimonials/1771382703695_TECH_SARTHI_SYMBOL.png', '2026-02-18 02:45:03', '2026-02-18 02:45:03');

-- --------------------------------------------------------

--
-- Table structure for table `upcoming_events`
--

CREATE TABLE `upcoming_events` (
  `id` int(11) NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `event_date` date NOT NULL,
  `file_path` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activities`
--
ALTER TABLE `activities`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `admin_users`
--
ALTER TABLE `admin_users`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `department`
--
ALTER TABLE `department`
  ADD PRIMARY KEY (`dept_id`);

--
-- Indexes for table `dept_about_images`
--
ALTER TABLE `dept_about_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_about_text`
--
ALTER TABLE `dept_about_text`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_academic_calendar`
--
ALTER TABLE `dept_academic_calendar`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_achievements_staff`
--
ALTER TABLE `dept_achievements_staff`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_achievements_student`
--
ALTER TABLE `dept_achievements_student`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_diploma_courses`
--
ALTER TABLE `dept_diploma_courses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_extension_activities`
--
ALTER TABLE `dept_extension_activities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_faculty`
--
ALTER TABLE `dept_faculty`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_industrial_advisory`
--
ALTER TABLE `dept_industrial_advisory`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_mou_linkages`
--
ALTER TABLE `dept_mou_linkages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_phd_candidates`
--
ALTER TABLE `dept_phd_candidates`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_photo_gallery`
--
ALTER TABLE `dept_photo_gallery`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_placed_students`
--
ALTER TABLE `dept_placed_students`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_placement_data`
--
ALTER TABLE `dept_placement_data`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_research_advisory`
--
ALTER TABLE `dept_research_advisory`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_research_publications`
--
ALTER TABLE `dept_research_publications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_skill_courses`
--
ALTER TABLE `dept_skill_courses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_student_activities`
--
ALTER TABLE `dept_student_activities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_syllabus`
--
ALTER TABLE `dept_syllabus`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `dept_workshops_conferences`
--
ALTER TABLE `dept_workshops_conferences`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dept_id` (`dept_id`);

--
-- Indexes for table `downloads`
--
ALTER TABLE `downloads`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_name` (`name`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indexes for table `dvv_docs`
--
ALTER TABLE `dvv_docs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `faqs`
--
ALTER TABLE `faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_alumni`
--
ALTER TABLE `feedback_alumni`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_employers`
--
ALTER TABLE `feedback_employers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_links`
--
ALTER TABLE `feedback_links`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_students_college`
--
ALTER TABLE `feedback_students_college`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_student_curriculum`
--
ALTER TABLE `feedback_student_curriculum`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `feedback_teachers`
--
ALTER TABLE `feedback_teachers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_slider`
--
ALTER TABLE `home_slider`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `iqac_alerts`
--
ALTER TABLE `iqac_alerts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `naac_certificates`
--
ALTER TABLE `naac_certificates`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `naac_docs`
--
ALTER TABLE `naac_docs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_criteria` (`criteria`),
  ADD KEY `idx_metric_no` (`metric_no`);

--
-- Indexes for table `newspapers`
--
ALTER TABLE `newspapers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tenders`
--
ALTER TABLE `tenders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activities`
--
ALTER TABLE `activities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `department`
--
ALTER TABLE `department`
  MODIFY `dept_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `dept_about_images`
--
ALTER TABLE `dept_about_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `dept_about_text`
--
ALTER TABLE `dept_about_text`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_academic_calendar`
--
ALTER TABLE `dept_academic_calendar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_achievements_staff`
--
ALTER TABLE `dept_achievements_staff`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_achievements_student`
--
ALTER TABLE `dept_achievements_student`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_diploma_courses`
--
ALTER TABLE `dept_diploma_courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_extension_activities`
--
ALTER TABLE `dept_extension_activities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_faculty`
--
ALTER TABLE `dept_faculty`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `dept_industrial_advisory`
--
ALTER TABLE `dept_industrial_advisory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_mou_linkages`
--
ALTER TABLE `dept_mou_linkages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_phd_candidates`
--
ALTER TABLE `dept_phd_candidates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_photo_gallery`
--
ALTER TABLE `dept_photo_gallery`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_placed_students`
--
ALTER TABLE `dept_placed_students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_placement_data`
--
ALTER TABLE `dept_placement_data`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_research_advisory`
--
ALTER TABLE `dept_research_advisory`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_research_publications`
--
ALTER TABLE `dept_research_publications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_skill_courses`
--
ALTER TABLE `dept_skill_courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_student_activities`
--
ALTER TABLE `dept_student_activities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_syllabus`
--
ALTER TABLE `dept_syllabus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `dept_workshops_conferences`
--
ALTER TABLE `dept_workshops_conferences`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `downloads`
--
ALTER TABLE `downloads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `feedback_alumni`
--
ALTER TABLE `feedback_alumni`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `feedback_employers`
--
ALTER TABLE `feedback_employers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `feedback_links`
--
ALTER TABLE `feedback_links`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `feedback_students_college`
--
ALTER TABLE `feedback_students_college`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `feedback_student_curriculum`
--
ALTER TABLE `feedback_student_curriculum`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `feedback_teachers`
--
ALTER TABLE `feedback_teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `home_slider`
--
ALTER TABLE `home_slider`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `iqac_alerts`
--
ALTER TABLE `iqac_alerts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `naac_certificates`
--
ALTER TABLE `naac_certificates`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `newspapers`
--
ALTER TABLE `newspapers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `dept_about_images`
--
ALTER TABLE `dept_about_images`
  ADD CONSTRAINT `dept_about_images_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_about_text`
--
ALTER TABLE `dept_about_text`
  ADD CONSTRAINT `dept_about_text_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_academic_calendar`
--
ALTER TABLE `dept_academic_calendar`
  ADD CONSTRAINT `dept_academic_calendar_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_achievements_staff`
--
ALTER TABLE `dept_achievements_staff`
  ADD CONSTRAINT `dept_achievements_staff_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_achievements_student`
--
ALTER TABLE `dept_achievements_student`
  ADD CONSTRAINT `dept_achievements_student_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_diploma_courses`
--
ALTER TABLE `dept_diploma_courses`
  ADD CONSTRAINT `dept_diploma_courses_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_extension_activities`
--
ALTER TABLE `dept_extension_activities`
  ADD CONSTRAINT `dept_extension_activities_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_faculty`
--
ALTER TABLE `dept_faculty`
  ADD CONSTRAINT `dept_faculty_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_industrial_advisory`
--
ALTER TABLE `dept_industrial_advisory`
  ADD CONSTRAINT `dept_industrial_advisory_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_mou_linkages`
--
ALTER TABLE `dept_mou_linkages`
  ADD CONSTRAINT `dept_mou_linkages_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_phd_candidates`
--
ALTER TABLE `dept_phd_candidates`
  ADD CONSTRAINT `dept_phd_candidates_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_photo_gallery`
--
ALTER TABLE `dept_photo_gallery`
  ADD CONSTRAINT `dept_photo_gallery_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_placed_students`
--
ALTER TABLE `dept_placed_students`
  ADD CONSTRAINT `dept_placed_students_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_placement_data`
--
ALTER TABLE `dept_placement_data`
  ADD CONSTRAINT `dept_placement_data_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_research_advisory`
--
ALTER TABLE `dept_research_advisory`
  ADD CONSTRAINT `dept_research_advisory_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_research_publications`
--
ALTER TABLE `dept_research_publications`
  ADD CONSTRAINT `dept_research_publications_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_skill_courses`
--
ALTER TABLE `dept_skill_courses`
  ADD CONSTRAINT `dept_skill_courses_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_student_activities`
--
ALTER TABLE `dept_student_activities`
  ADD CONSTRAINT `dept_student_activities_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_syllabus`
--
ALTER TABLE `dept_syllabus`
  ADD CONSTRAINT `dept_syllabus_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;

--
-- Constraints for table `dept_workshops_conferences`
--
ALTER TABLE `dept_workshops_conferences`
  ADD CONSTRAINT `dept_workshops_conferences_ibfk_1` FOREIGN KEY (`dept_id`) REFERENCES `department` (`dept_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
