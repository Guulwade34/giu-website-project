-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 07, 2026 at 11:37 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `giu_website`
--

-- --------------------------------------------------------

--
-- Table structure for table `alumni`
--

CREATE TABLE `alumni` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `program` varchar(255) DEFAULT NULL,
  `graduation_year` varchar(50) DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  `position_title` varchar(255) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `linkedin_url` varchar(500) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `alumni`
--

INSERT INTO `alumni` (`id`, `full_name`, `program`, `graduation_year`, `company`, `position_title`, `bio`, `image`, `linkedin_url`, `featured`, `status`, `created_at`) VALUES
(1, 'abdi', 'science', '2026', 'hormuud', 'engineer', 'gvvvvvvvvvvvvvvvcgdf', 'alumni_1778863147_6316.png', 'https://www.facebook.com/', 1, 'draft', '2026-05-15 16:39:07'),
(2, 'Mohamed Ali Hassan', 'Computer Science', '2024', 'Hormuud Telecom', 'Software Engineer', 'Mohamed graduated from GIU with outstanding academic performance and currently works as a software engineer building enterprise systems and digital solutions.', 'alumni_1778864721_5253.png', 'https://linkedin.com/in/mohamedali', 1, 'published', '2026-05-15 16:45:31'),
(3, 'Amina Abdullahi', 'Medicine', '2023', 'Kismayo General Hospital', 'Medical Doctor', 'Amina is one of the successful medical graduates from GIU currently serving as a doctor helping communities through modern healthcare services.', 'alumni_1778864651_2704.png', 'https://linkedin.com/in/aminaabdullahi', 1, 'published', '2026-05-15 16:45:31'),
(4, 'Abdirahman Yusuf', 'Business Administration', '2022', 'Dahabshiil', 'Finance Officer', 'Abdirahman works in financial management and business operations after graduating from GIU business faculty.', 'alumni_1778864563_9740.png', 'https://linkedin.com/in/abdirahmanyusuf', 0, 'published', '2026-05-15 16:45:31'),
(5, 'Fadumo Mohamed', 'Information Technology', '2024', 'Somali Innovation Hub', 'UI/UX Designer', 'Fadumo specializes in modern UI/UX design and digital branding solutions for startups and organizations.', 'alumni_1778864425_6875.png', 'https://linkedin.com/in/fadumomohamed', 1, 'published', '2026-05-15 16:45:31'),
(6, 'Ahmed Nur', 'Public Health', '2021', 'WHO Somalia', 'Public Health Officer', 'Ahmed contributes to healthcare awareness and disease prevention programs across Somalia.', 'alumni_1778864334_6376.png', 'https://linkedin.com/in/ahmednur', 0, 'published', '2026-05-15 16:45:31'),
(7, 'Khadija Osman', 'Education', '2023', 'GIU', 'Lecturer Assistant', 'Khadija supports academic teaching and student mentoring programs within GIU.', 'alumni_1778864309_1404.png', 'https://linkedin.com/in/khadijaosman', 0, 'published', '2026-05-15 16:45:31'),
(8, 'Abdinasir Jama', 'Computer Science', '2022', 'Premier Bank', 'System Administrator', 'Abdinasir manages enterprise infrastructure, cybersecurity and banking systems.', 'alumni_1778864007_4543.png', 'https://linkedin.com/in/abdinasirjama', 1, 'published', '2026-05-15 16:45:31'),
(9, 'Hodan Ali', 'Nursing', '2024', 'Kismayo Hospital', 'Senior Nurse', 'Hodan is dedicated to patient care and modern nursing practices serving local communities.', 'alumni_1778863930_9110.png', 'https://linkedin.com/in/hodanali', 0, 'published', '2026-05-15 16:45:31'),
(10, 'Mohamed Ibrahim', 'Accounting', '2020', 'Salaam Bank', 'Senior Accountant', 'Mohamed leads financial reporting and auditing operations in the banking sector.', 'alumni_1778864139_7845.png', 'https://linkedin.com/in/mohamedibrahim', 0, 'published', '2026-05-15 16:45:31'),
(11, 'Najma Hassan', 'Business Administration', '2023', 'Najma Fashion', 'Entrepreneur', 'Najma established her own successful fashion and retail company after graduating from GIU.', 'alumni_1778864212_5541.png', 'https://linkedin.com/in/najmahassan', 1, 'published', '2026-05-15 16:45:31'),
(12, 'Abdiqadir Farah', 'Engineering', '2021', 'SomPower', 'Electrical Engineer', 'Abdiqadir works in infrastructure and energy systems development projects.', 'alumni_1778863849_1158.png', 'https://linkedin.com/in/abdiqadirfarah', 0, 'published', '2026-05-15 16:45:31'),
(13, 'Maryan Ahmed', 'Information Technology', '2024', 'Google Remote Programs', 'Frontend Developer', 'Maryan specializes in React and frontend engineering while working on international projects remotely.', 'alumni_1778864075_1709.png', 'https://linkedin.com/in/maryanahmed', 1, 'published', '2026-05-15 16:45:31');

-- --------------------------------------------------------

--
-- Table structure for table `alumni_mentors`
--

CREATE TABLE `alumni_mentors` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `position_title` varchar(255) DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `bio` longtext DEFAULT NULL,
  `linkedin` varchar(255) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `applicants`
--

CREATE TABLE `applicants` (
  `id` int(11) NOT NULL,
  `application_id` varchar(100) DEFAULT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `program` varchar(150) NOT NULL,
  `gender` varchar(20) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `address` text DEFAULT NULL,
  `message` text DEFAULT NULL,
  `document` varchar(255) DEFAULT NULL,
  `status` enum('pending','reviewing','approved','rejected','interview','enrolled') DEFAULT 'pending',
  `submitted_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `applicants`
--

INSERT INTO `applicants` (`id`, `application_id`, `full_name`, `email`, `phone`, `program`, `gender`, `date_of_birth`, `address`, `message`, `document`, `status`, `submitted_at`) VALUES
(1, 'GIU-2026-DD91F8', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', NULL, NULL, NULL, 'fg', '1778150682_69fc6d1a28765.png', '', '2026-05-07 10:44:42'),
(2, 'GIU-2026-DF7D1E', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', NULL, NULL, NULL, 'fg', NULL, 'pending', '2026-05-07 10:44:50'),
(3, 'GIU-2026-3E00B8', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', NULL, NULL, NULL, 'fg', NULL, 'pending', '2026-05-07 10:44:51'),
(4, 'GIU-2026-988330', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', NULL, NULL, NULL, 'fg', NULL, 'pending', '2026-05-07 10:44:52'),
(5, 'GIU-2026-DC42B7', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', '1778150725_69fc6d45a7704.png', 'pending', '2026-05-07 10:45:25'),
(6, 'GIU-2026-D034F7', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'pending', '2026-05-07 10:45:51'),
(7, 'GIU-2026-3AC363', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'pending', '2026-05-07 10:45:52'),
(8, 'GIU-2026-58C82B', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'pending', '2026-05-07 10:45:52'),
(9, 'GIU-2026-BD9BB8', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'pending', '2026-05-07 10:45:53'),
(10, 'GIU-2026-7A45D0', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'pending', '2026-05-07 10:45:53'),
(11, 'GIU-2026-815A46', 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', NULL, NULL, NULL, 'erterhyk', NULL, 'approved', '2026-05-07 10:45:53'),
(19, 'GIU-2026-0677B1', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Information Technology', NULL, NULL, NULL, '', '1778873956_6a077664164bd.png', '', '2026-05-15 19:39:16'),
(20, 'GIU-2026-78BB30', 'Dr. Hassan Yusuf Hassan', 'abhft@gmail.com', '+252610000000', 'Public Health', NULL, NULL, NULL, 'ewder', NULL, '', '2026-05-20 12:31:12');

-- --------------------------------------------------------

--
-- Table structure for table `applicant_timeline`
--

CREATE TABLE `applicant_timeline` (
  `id` int(11) NOT NULL,
  `applicant_id` int(11) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` enum('completed','current','pending') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `career_applications`
--

CREATE TABLE `career_applications` (
  `id` int(11) NOT NULL,
  `service_id` int(11) DEFAULT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(100) DEFAULT NULL,
  `faculty` varchar(255) DEFAULT NULL,
  `program` varchar(255) DEFAULT NULL,
  `cv_file` varchar(255) DEFAULT NULL,
  `cover_letter` longtext DEFAULT NULL,
  `status` varchar(50) DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `career_services`
--

CREATE TABLE `career_services` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `benefits` longtext DEFAULT NULL,
  `activities` longtext DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'active',
  `featured` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `career_services`
--

INSERT INTO `career_services` (`id`, `title`, `category`, `description`, `content`, `benefits`, `activities`, `image`, `status`, `featured`, `created_at`) VALUES
(1, 'Internship Opportunities', 'Internship', 'Connecting students with internship placements, practical training, and workplace exposure.', 'GIU Career Development Center helps students access internship opportunities with companies, NGOs, institutions, and public organizations.', 'Practical work experience\r\nProfessional networking\r\nCareer readiness\r\nWorkplace confidence', 'Internship orientation\r\nCV preparation\r\nEmployer matching\r\nWorkplace training', NULL, 'active', 1, '2026-06-01 19:27:21'),
(2, 'Employer Partnerships', 'Employer Partnership', 'Building strong relationships with companies, NGOs, government offices, and institutions.', 'GIU works with employers to create training, internship, recruitment, and graduate employment opportunities.', 'Employer connections\r\nRecruitment opportunities\r\nIndustry exposure\r\nProfessional growth', 'Employer talks\r\nCareer fairs\r\nPartnership meetings\r\nRecruitment events', NULL, 'active', 1, '2026-06-01 19:27:21'),
(3, 'Graduate Employment', 'Graduate Employment', 'Supporting graduates with job readiness, CV preparation, interviews, and career planning.', 'This service prepares graduates for the labor market through coaching, employment guidance, and job readiness support.', 'CV improvement\r\nInterview preparation\r\nCareer confidence\r\nJob search skills', 'Career coaching\r\nMock interviews\r\nJob search training\r\nGraduate tracking', 'career_6a1ddd50829e7.jpeg', 'active', 1, '2026-06-01 19:27:21'),
(4, 'Alumni Mentorship', 'Alumni Mentorship', 'Connecting current students with successful alumni for guidance and professional networking.', 'GIU alumni mentors support students through advice, career guidance, professional experience, and networking.', 'Mentorship\r\nNetworking\r\nCareer advice\r\nProfessional inspiration', 'Mentor sessions\r\nAlumni talks\r\nCareer guidance\r\nNetworking events', NULL, 'active', 0, '2026-06-01 19:27:21'),
(5, 'Career Counseling', 'Career Counseling', 'Helping students choose career paths aligned with their skills, interests, and academic programs.', 'Career counseling helps students understand their strengths, explore opportunities, and make better professional decisions.', 'Clear career direction\r\nConfidence\r\nAcademic-career alignment\r\nPersonal development', 'One-to-one counseling\r\nCareer assessments\r\nProgram guidance\r\nGoal planning', NULL, 'active', 0, '2026-06-01 19:27:21'),
(6, 'Career Events', 'Career Event', 'Organizing job fairs, employer talks, workshops, seminars, and professional development sessions.', 'Career events connect students with employers, alumni, trainers, and professional opportunities.', 'Employer access\r\nCareer exposure\r\nSkills development\r\nProfessional networking', 'Job fairs\r\nWorkshops\r\nEmployer talks\r\nProfessional seminars', NULL, 'active', 0, '2026-06-01 19:27:21');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `status` enum('unread','read') DEFAULT 'unread',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `full_name`, `email`, `phone`, `subject`, `message`, `status`, `created_at`) VALUES
(1, 'Unity Ai chat', 'unityaichat@gmail.com', '2133645', 'Support', '5', 'read', '2026-05-15 06:15:00'),
(2, 'Abdinasir Ali guulwade', 'unityaichat@gmail.com', '0623426430', 'Admissions', 'please help me', 'read', '2026-05-15 06:32:22');

-- --------------------------------------------------------

--
-- Table structure for table `employer_partners`
--

CREATE TABLE `employer_partners` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `website` varchar(255) DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `excerpt` text DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `event_date` date DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `event_time` varchar(100) DEFAULT NULL,
  `registration_open` tinyint(1) DEFAULT 1,
  `registration_start` date DEFAULT NULL,
  `registration_end` date DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `title`, `slug`, `excerpt`, `description`, `image`, `category`, `location`, `event_date`, `start_date`, `end_date`, `event_time`, `registration_open`, `registration_start`, `registration_end`, `featured`, `status`, `created_at`) VALUES
(1, 'AI and the Future of Education', 'ai-and-the-future-of-education', 'A professional seminar exploring how artificial intelligence is transforming teaching, learning, and university administration.', 'Gedo International University will host a seminar focused on the role of Artificial Intelligence in modern education. The session will discuss AI-powered learning tools, digital classrooms, academic research support, and ethical use of technology in higher education.', NULL, 'Seminar', 'GIU Main Auditorium', '2026-05-24', NULL, NULL, '10:00 AM - 12:00 PM', 1, '2026-05-01', '2026-05-23', 1, 'published', '2026-05-15 09:06:37'),
(2, 'GIU Open Day 2026', 'giu-open-day-2026', 'An open campus event for prospective students, parents, and community members to explore GIU programs and facilities.', 'GIU Open Day welcomes new applicants, parents, and community members to visit the campus, meet faculty members, explore academic programs, and receive guidance about admission requirements and student life.', NULL, 'Open Day', 'GIU Campus', '2026-05-31', NULL, NULL, '09:00 AM - 02:00 PM', 1, '2026-05-05', '2026-05-30', 1, 'published', '2026-05-15 09:06:37'),
(3, 'Web Development Practical Workshop', 'web-development-practical-workshop', 'A hands-on workshop introducing students to modern web development using HTML, CSS, JavaScript, React, and APIs.', 'This practical workshop is designed for students interested in modern web development. Participants will learn how websites are built, how frontend communicates with backend APIs, and how to create responsive user interfaces.', NULL, 'Workshop', 'Computer Lab 3', '2026-06-07', NULL, NULL, '01:00 PM - 04:00 PM', 1, '2026-05-20', '2026-06-06', 0, 'published', '2026-05-15 09:06:37'),
(4, 'Research Methodology Seminar', 'research-methodology-seminar', 'A seminar helping students understand research design, academic writing, data collection, and citation methods.', 'The Research Methodology Seminar will guide students through the foundations of academic research. Topics include problem statement development, literature review, research ethics, questionnaire design, data analysis, and referencing.', NULL, 'Seminar', 'Library Hall', '2026-06-14', NULL, NULL, '09:30 AM - 12:30 PM', 1, '2026-05-25', '2026-06-13', 0, 'published', '2026-05-15 09:06:37'),
(5, 'Renewable Energy Conference', 'renewable-energy-conference', 'A conference focused on sustainable energy, solar technology, climate awareness, and community development.', 'GIU will host a Renewable Energy Conference bringing together students, lecturers, professionals, and community leaders to discuss clean energy solutions, solar power opportunities, and sustainable development in the region.', NULL, 'Conference', 'GIU Conference Center', '2026-06-21', NULL, NULL, '09:00 AM - 03:00 PM', 1, '2026-06-01', '2026-06-20', 0, 'published', '2026-05-15 09:06:37'),
(6, 'Graduation Ceremony 2026', 'graduation-ceremony-2026', 'A formal graduation ceremony celebrating the achievements of GIU students and the completion of their academic journey.', 'Gedo International University will celebrate the Graduation Ceremony 2026 with students, families, faculty, and guests. The ceremony will include speeches, awards, certificate presentations, and recognition of outstanding graduates.', 'event_1778947511_2952.png', 'Ceremony', 'GIU Main Auditorium', '2026-06-28', NULL, NULL, '10:00 AM - 01:00 PM', 0, NULL, NULL, 1, 'published', '2026-05-15 09:06:37'),
(7, 'Cybersecurity Awareness Session', 'cybersecurity-awareness-session', 'An awareness session teaching students how to protect personal data, accounts, and digital systems from cyber threats.', 'This cybersecurity session will introduce students to online safety, password protection, phishing prevention, secure browsing, and responsible digital behavior. It is suitable for students from all faculties.', NULL, 'Seminar', 'ICT Lab', '2026-07-05', NULL, NULL, '02:00 PM - 04:00 PM', 1, '2026-06-20', '2026-07-04', 0, 'published', '2026-05-15 09:06:37'),
(8, 'Entrepreneurship and Innovation Talk', 'entrepreneurship-and-innovation-talk', 'A motivational talk designed to inspire students to develop business ideas, startups, and innovative community solutions.', 'The Entrepreneurship and Innovation Talk will feature business professionals and lecturers discussing startup planning, business models, innovation strategies, leadership, and youth entrepreneurship opportunities.', NULL, 'Talk', 'Business Hall', '2026-07-12', NULL, NULL, '11:00 AM - 01:00 PM', 1, '2026-06-25', '2026-07-11', 0, 'published', '2026-05-15 09:06:37'),
(9, 'Community Service Day', 'community-service-day', 'A university community service event encouraging students and staff to participate in social responsibility activities.', 'GIU Community Service Day promotes student engagement, teamwork, environmental care, and community contribution. Activities may include cleaning campaigns, awareness programs, and volunteer service.', NULL, 'Community', 'GIU Surroundings', '2026-07-19', NULL, NULL, '08:00 AM - 12:00 PM', 1, '2026-07-01', '2026-07-18', 0, 'published', '2026-05-15 09:06:37'),
(10, 'Cultural Night 2026', 'cultural-night-2026', 'A cultural event celebrating student diversity, traditional performances, poetry, arts, and Somali heritage.', 'Cultural Night 2026 will bring together students and staff to celebrate culture, creativity, and heritage through performances, poetry, traditional dress, music, and student-led presentations.', NULL, 'Cultural', 'GIU Amphitheater', '2026-07-26', NULL, NULL, '06:00 PM - 09:00 PM', 1, '2026-07-05', '2026-07-25', 0, 'published', '2026-05-15 09:06:37'),
(11, 'Health and Wellness Seminar', 'health-and-wellness-seminar', 'A seminar focused on student health, mental wellbeing, hygiene, nutrition, and healthy campus life.', 'The Health and Wellness Seminar will cover physical health, mental wellbeing, nutrition, hygiene, stress management, and healthy student routines. Health professionals and lecturers will lead the discussion.', NULL, 'Seminar', 'Health Sciences Building', '2026-08-02', NULL, NULL, '10:00 AM - 12:00 PM', 1, '2026-07-15', '2026-08-01', 0, 'published', '2026-05-15 09:06:37'),
(12, 'Robotics and Automation Workshop', 'robotics-and-automation-workshop', 'A practical workshop introducing robotics, automation systems, sensors, and future engineering technologies.', 'This workshop introduces students to robotics and automation concepts. Participants will learn about sensors, microcontrollers, automated systems, and how robotics is used in industries and education.', NULL, 'Workshop', 'Engineering Lab', '2026-08-09', NULL, NULL, '01:00 PM - 04:00 PM', 1, '2026-07-20', '2026-08-08', 0, 'published', '2026-05-15 09:06:37'),
(13, 'Academic Writing Skills Training', 'academic-writing-skills-training', 'A training session helping students improve essays, reports, references, grammar, and academic communication.', 'This training helps students improve academic writing, report formatting, citation style, grammar, paragraph structure, and professional communication required for university assignments and research papers.', NULL, 'Training', 'Library Hall', '2026-08-16', NULL, NULL, '09:00 AM - 11:30 AM', 1, '2026-07-28', '2026-08-15', 0, 'published', '2026-05-15 09:06:37'),
(14, 'Public Health Awareness Campaign', 'public-health-awareness-campaign', 'A campaign promoting public health knowledge, disease prevention, hygiene, and community awareness.', 'The Public Health Awareness Campaign will involve health science students and lecturers sharing information about hygiene, prevention, community health, and public awareness through presentations and outreach activities.', 'event_1778837555_1106.png', 'Campaign', 'GIU Campus', '2026-08-23', NULL, NULL, '08:30 AM - 12:30 PM', 1, '2026-08-01', '2026-08-22', 0, 'published', '2026-05-15 09:06:37'),
(15, 'Digital Marketing Masterclass', 'digital-marketing-masterclass', 'A masterclass teaching students and entrepreneurs about branding, social media marketing, and online business growth.', 'The Digital Marketing Masterclass will cover branding, content strategy, social media campaigns, customer engagement, analytics, and digital tools for modern businesses and organizations.', 'event_1778837057_9492.png', 'Masterclass', 'Business Hall', '2026-08-30', NULL, NULL, '10:00 AM - 01:00 PM', 1, '2026-08-10', '2026-08-29', 0, 'published', '2026-05-15 09:06:37'),
(16, 'Career Guidance and Employability Day', 'career-guidance-and-employability-day', 'A career development event helping students prepare CVs, interviews, job search strategies, and professional skills.', 'Career Guidance and Employability Day supports students in preparing for the job market. Sessions include CV writing, interview preparation, workplace communication, internship guidance, and career planning.', 'event_1778836816_8804.png', 'Career', 'GIU Conference Center', '2026-09-06', NULL, NULL, '09:00 AM - 02:00 PM', 1, '2026-08-15', '2026-09-05', 1, 'published', '2026-05-15 09:06:37'),
(17, 'Faculty Research Forum', 'faculty-research-forum', 'A research forum where faculty members present academic work, research ideas, and community development studies.', 'The Faculty Research Forum provides a platform for lecturers and researchers to present academic work, discuss research challenges, share findings, and encourage collaboration across faculties.', 'event_1778836704_7164.png', 'Research', 'Research Center', '2026-09-13', NULL, NULL, '10:00 AM - 01:00 PM', 0, NULL, NULL, 0, 'published', '2026-05-15 09:06:37'),
(18, 'Student Leadership Workshop', 'student-leadership-workshop', 'A workshop designed to build leadership, teamwork, communication, and decision-making skills among students.', 'The Student Leadership Workshop will train students in leadership principles, teamwork, responsibility, communication skills, public speaking, and ethical decision-making for academic and community life.', 'event_1778836579_6617.png', 'Workshop', 'Student Affairs Hall', '2026-09-20', NULL, NULL, '02:00 PM - 05:00 PM', 1, '2026-09-01', '2026-09-19', 0, 'published', '2026-05-15 09:06:37'),
(19, 'Admissions Information Session', 'admissions-information-session', 'An information session for applicants explaining programs, entry requirements, deadlines, and application procedures.', 'The Admissions Information Session is designed for prospective students and parents. The admissions team will explain available programs, application steps, required documents, deadlines, and scholarship information.', 'event_1778836420_7460.png', 'Admissions', 'Admissions Office Hall', '2026-09-27', NULL, NULL, '09:00 AM - 11:00 AM', 1, '2026-09-05', '2026-09-26', 1, 'published', '2026-05-15 09:06:37'),
(20, 'Technology and Innovation Exhibition', 'technology-and-innovation-exhibition', 'An exhibition where students showcase technology projects, business ideas, digital solutions, and academic innovations.', 'The Technology and Innovation Exhibition will showcase student projects from different faculties, including software systems, business ideas, health solutions, educational tools, and community-based innovations.', 'event_1778836370_2047.png', 'Exhibition', 'GIU Main Hall', '2026-10-04', NULL, NULL, '09:00 AM - 03:00 PM', 1, '2026-09-15', '2026-10-03', 1, 'published', '2026-05-15 09:06:37');

-- --------------------------------------------------------

--
-- Table structure for table `event_registrations`
--

CREATE TABLE `event_registrations` (
  `id` int(11) NOT NULL,
  `event_id` int(11) DEFAULT NULL,
  `full_name` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `event_registrations`
--

INSERT INTO `event_registrations` (`id`, `event_id`, `full_name`, `email`, `phone`, `message`, `created_at`) VALUES
(1, 20, 'Unity Ai chat', 'unityaichat@gmail.com', '54878986', 'jg7rthkdf', '2026-05-15 09:59:11'),
(2, 19, 'Unity Ai chat', 'unityaichat@gmail.com', '06125478', 'dsdsdfs', '2026-05-15 10:44:52'),
(3, 14, 'hassan ali rooble', 'unityaichat@gmail.com', '06125874', 'qeewwwwwwwwww', '2026-05-15 10:45:44'),
(4, 20, 'bbbbbbbbbbbbbbb', 'bbbbbb@gmail.com', '8888888888888', 'bbbbbbggggggf', '2026-05-25 17:47:09');

-- --------------------------------------------------------

--
-- Table structure for table `faculties`
--

CREATE TABLE `faculties` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `slug` varchar(150) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `vision` text DEFAULT NULL,
  `mission` text DEFAULT NULL,
  `core_values` text DEFAULT NULL,
  `career_opportunities` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `sort_order` int(11) DEFAULT 0,
  `banner_image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `faculties`
--

INSERT INTO `faculties` (`id`, `name`, `slug`, `icon`, `description`, `vision`, `mission`, `core_values`, `career_opportunities`, `image`, `status`, `created_at`, `sort_order`, `banner_image`) VALUES
(1, 'Faculty of Computer Science', 'faculty-of-computer-science', 'Laptop', 'Software development, artificial intelligence, data science, networking and modern technology.', '', '', '', '', 'faculty_1779980036_3866.png', 'active', '2026-05-27 08:58:03', 1, NULL),
(2, 'Faculty of Business Administration', 'faculty-of-business-administration', 'Building2', 'Finance, accounting, entrepreneurship, management and business leadership.', '', '', '', '', 'faculty_1779979942_1939.png', 'active', '2026-05-27 08:58:03', 2, NULL),
(3, 'Faculty of Health Sciences', 'faculty-of-health-sciences', 'HeartPulse', 'Public health, community health, healthcare management and medical support studies.', '', '', '', '', 'faculty_1779980366_3794.png', 'active', '2026-05-27 08:58:03', 3, NULL),
(4, 'Faculty of Education', 'faculty-of-education', 'GraduationCap', 'Teacher education, curriculum development, learning methods and academic leadership.', NULL, NULL, NULL, NULL, '', 'active', '2026-05-27 08:58:03', 4, NULL),
(5, 'Faculty of Sharia & Law', 'faculty-of-sharia-and-law', 'Scale', 'Islamic law, legal studies, justice systems, civil law and legal practice.', NULL, NULL, NULL, NULL, NULL, 'active', '2026-05-28 10:07:12', 5, NULL),
(6, '//////////////////', '', 'GraduationCap', 'NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN', 'B', '', '', '', '', 'active', '2026-05-28 15:23:50', 6, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `faqs`
--

CREATE TABLE `faqs` (
  `id` int(11) NOT NULL,
  `question` text DEFAULT NULL,
  `answer` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gallery`
--

CREATE TABLE `gallery` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) DEFAULT 'Campus',
  `media_type` enum('image','video','youtube') DEFAULT 'image',
  `image` varchar(255) DEFAULT NULL,
  `youtube_url` varchar(500) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gallery`
--

INSERT INTO `gallery` (`id`, `title`, `category`, `media_type`, `image`, `youtube_url`, `description`, `featured`, `status`, `created_at`, `updated_at`) VALUES
(1, 'GIU Main Campus View', 'Campus', 'image', 'campus-view.jpg', '', 'A professional view of Gedo International University main campus and academic buildings.', 1, 'published', '2026-05-16 18:18:12', '2026-05-16 18:18:12'),
(2, 'Graduation Ceremony 2026', 'Graduation', 'image', 'graduation-2026.jpg', '', 'GIU students celebrating their graduation ceremony with faculty, families, and university leaders.', 1, 'published', '2026-05-16 18:18:12', '2026-05-16 18:18:12'),
(3, 'Computer Lab Practical Session', 'Students', 'image', 'computer-lab.jpg', '', 'Students participating in a practical computer lab session focused on technology and innovation.', 0, 'published', '2026-05-16 18:18:12', '2026-05-16 18:18:12'),
(4, 'Academic Research Conference', 'Conference', 'image', 'research-conference.jpg', '', 'University conference bringing together students, lecturers, and researchers for academic presentations.', 1, 'published', '2026-05-16 18:18:12', '2026-05-16 18:18:12'),
(5, 'Student Sports Tournament', 'Sports', 'image', 'gallery_1778955510_3964.png', '', 'GIU students taking part in campus sports activities and inter-faculty competitions.', 0, 'published', '2026-05-16 18:18:12', '2026-05-16 18:18:30');

-- --------------------------------------------------------

--
-- Table structure for table `home_settings`
--

CREATE TABLE `home_settings` (
  `id` int(11) NOT NULL DEFAULT 1,
  `hero_badge` varchar(255) DEFAULT 'Gedo International University',
  `hero_title` text DEFAULT NULL,
  `hero_text` text DEFAULT NULL,
  `hero_primary_button` varchar(255) DEFAULT 'Apply Now',
  `hero_primary_link` varchar(255) DEFAULT '/admissions',
  `hero_secondary_button` varchar(255) DEFAULT 'Explore Programs',
  `hero_secondary_link` varchar(255) DEFAULT '/academics',
  `students_count` int(11) DEFAULT 2500,
  `programs_count` int(11) DEFAULT 35,
  `lecturers_count` int(11) DEFAULT 120,
  `faculties_count` int(11) DEFAULT 8,
  `faculties_title` varchar(255) DEFAULT 'Academics',
  `faculties_subtitle` text DEFAULT NULL,
  `faculty_1_title` varchar(255) DEFAULT 'Computer Science',
  `faculty_1_desc` text DEFAULT NULL,
  `faculty_2_title` varchar(255) DEFAULT 'Business & Economics',
  `faculty_2_desc` text DEFAULT NULL,
  `faculty_3_title` varchar(255) DEFAULT 'Health Sciences',
  `faculty_3_desc` text DEFAULT NULL,
  `cta_title` text DEFAULT NULL,
  `cta_text` text DEFAULT NULL,
  `cta_button` varchar(255) DEFAULT 'Apply Now',
  `cta_link` varchar(255) DEFAULT '/admissions',
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_settings`
--

INSERT INTO `home_settings` (`id`, `hero_badge`, `hero_title`, `hero_text`, `hero_primary_button`, `hero_primary_link`, `hero_secondary_button`, `hero_secondary_link`, `students_count`, `programs_count`, `lecturers_count`, `faculties_count`, `faculties_title`, `faculties_subtitle`, `faculty_1_title`, `faculty_1_desc`, `faculty_2_title`, `faculty_2_desc`, `faculty_3_title`, `faculty_3_desc`, `cta_title`, `cta_text`, `cta_button`, `cta_link`, `updated_at`) VALUES
(1, 'Gedo International University', 'Build Your Future With Gedo International University', 'GIU provides quality education, innovation, leadership and practical learning for future professionals.', 'Apply Now', '/admissions', 'Explore Programs', '/academics', 2500, 35, 120, 8, 'Academics', 'Explore our academic programs and faculties.', 'Computer Science', 'Software, AI, Data Science & IT', 'Business & Economics', 'Finance, Accounting & Management', 'Health Sciences', 'Medical & Community Health', 'Start Your Academic Journey Today', 'Join Gedo International University and build your future with confidence.', 'Apply Now', '/admissions', '2026-05-21 09:12:35');

-- --------------------------------------------------------

--
-- Table structure for table `home_sliders`
--

CREATE TABLE `home_sliders` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `subtitle` text DEFAULT NULL,
  `button_text` varchar(100) DEFAULT 'Learn More',
  `button_link` varchar(255) DEFAULT '/',
  `image` varchar(255) DEFAULT NULL,
  `video` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_sliders`
--

INSERT INTO `home_sliders` (`id`, `title`, `subtitle`, `button_text`, `button_link`, `image`, `video`, `status`, `sort_order`, `created_at`) VALUES
(1, 'qosol wanaag', 'djafsefajlsdcasdjkl', 'Learn More', '/', 'slider_img_1779722688.jpeg', '', 'active', 0, '2026-05-21 09:34:20'),
(2, 'meeeeeee', 'cdggfccdfsetr\r\nbnvhjreusdf', 'Learn More', '/', 'slider_img_1779723068.png', '', 'active', 0, '2026-05-25 15:31:08');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `type` varchar(100) DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `news`
--

CREATE TABLE `news` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `excerpt` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `author` varchar(150) DEFAULT NULL,
  `views` int(11) DEFAULT 0,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('published','draft') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `news`
--

INSERT INTO `news` (`id`, `title`, `slug`, `category`, `excerpt`, `content`, `image`, `author`, `views`, `featured`, `status`, `created_at`) VALUES
(1, 'GIU Launches Digital Learning Initiative', 'giu-launches-digital-learning-initiative', 'Campus', 'Gedo International University introduces a new digital learning initiative to improve online academic access for students.', 'Gedo International University has launched a digital learning initiative designed to support modern education and improve access to academic resources. The initiative focuses on online learning materials, digital communication between lecturers and students, and improved access to university announcements. This step reflects GIU’s commitment to innovation, academic excellence, and student-centered learning.', 'news_1778830996_3467.jpg', 'GIU Media Team', 0, 1, 'published', '2026-05-14 17:39:42'),
(2, 'GIU Hosts Student Innovation Exhibition', 'giu-hosts-student-innovation-exhibition', 'Students', 'Students presented creative academic projects, business ideas, and technology solutions during the GIU innovation exhibition.', 'Gedo International University hosted a student innovation exhibition where students from different programs presented creative projects and practical solutions. The event encouraged teamwork, research, entrepreneurship, and problem-solving. University leaders praised the students for their creativity and commitment to academic growth.', 'news_1778831168_2539.jpg', 'Student Affairs Office', 0, 0, 'published', '2026-05-14 17:39:42'),
(3, 'New Academic Programs Announced for 2026', 'new-academic-programs-announced-for-2026', 'Academics', 'GIU announces new academic programs aimed at meeting the needs of students and the local community.', 'Gedo International University has announced new academic programs for the 2026 academic year. The programs are designed to meet growing educational and professional needs in the region. GIU continues to expand its academic offerings while focusing on quality education, practical skills, and community development.', 'news_1778831096_9153.webp', 'Academic Affairs', 0, 0, 'published', '2026-05-14 17:39:42');

-- --------------------------------------------------------

--
-- Table structure for table `programs`
--

CREATE TABLE `programs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `faculty` varchar(255) DEFAULT NULL,
  `duration` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `title_en` varchar(255) DEFAULT NULL,
  `title_so` varchar(255) DEFAULT NULL,
  `title_ar` varchar(255) DEFAULT NULL,
  `faculty_en` varchar(255) DEFAULT NULL,
  `faculty_so` varchar(255) DEFAULT NULL,
  `faculty_ar` varchar(255) DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `description_so` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `duration_en` varchar(100) DEFAULT NULL,
  `duration_so` varchar(100) DEFAULT NULL,
  `duration_ar` varchar(100) DEFAULT NULL,
  `fee_en` varchar(100) DEFAULT NULL,
  `fee_so` varchar(100) DEFAULT NULL,
  `fee_ar` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `programs`
--

INSERT INTO `programs` (`id`, `title`, `slug`, `faculty`, `duration`, `description`, `image`, `status`, `created_at`, `title_en`, `title_so`, `title_ar`, `faculty_en`, `faculty_so`, `faculty_ar`, `description_en`, `description_so`, `description_ar`, `duration_en`, `duration_so`, `duration_ar`, `fee_en`, `fee_so`, `fee_ar`) VALUES
(4, 'Bachelor of Computer Science', 'bachelor-of-computer-science', 'Computer Science', '4 Years', 'Software, AI, Data Science & Development', '1778356014_69ff8f2ed55be.jpg', 'active', '2026-05-09 17:23:13', 'Bachelor of Computer Science', 'Bachelor of Computer Science', 'بكالوريوس علوم الحاسوب', 'Computer Science', 'Computer Science', 'علوم الحاسوب', 'Software, AI, Data Science & Development', 'Software, AI, Data Science & Development', 'البرمجيات، الذكاء الاصطناعي، علم البيانات والتطوير', '4 Years', '4 Sano', '4 سنوات', '$450 / Semester', '$450 / Semester', '$450 / فصل'),
(5, 'Bachelor of Business Administration', 'bachelor-of-business-administration', 'Business', '4 Years', 'Finance, Accounting & Entrepreneurship', '1778355971_69ff8f0325c7b.jpg', 'active', '2026-05-09 17:23:13', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(6, 'Bachelor of Public Health', 'bachelor-of-public-health', 'Health Sciences', '4 Years', 'Community health and medical support', '1778355934_69ff8edea2a7e.jpg', 'active', '2026-05-09 17:23:13', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(7, 'Bachelor of Sharia & Law', 'bachelor-of-sharia-law', 'Sharia & Law', '4 Years', 'Islamic law and legal systems', '1778355877_69ff8ea52c6e9.jpg', 'active', '2026-05-09 17:23:13', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(8, 'Bachelor of Education', 'bachelor-of-education', 'Education', '4 Years', 'Teaching, learning, and academic development', '1778355838_69ff8e7e4efa8.jpg', 'active', '2026-05-09 17:23:13', 'Bachelor of Education', '', '', 'Education', '', '', 'Teaching, learning, and academic development', '', '', '4 Years', '', '', '540', '', ''),
(13, 'BBBBBBBBBBBB', 'bbbbbbbbbbbb', '//////////////////', '', '', NULL, 'active', '2026-05-28 15:30:38', 'BBBBBBBBBBBB', '', '', '//////////////////', '//////////////////', '//////////////////', '', '', '', '', '', '', '', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `quality_documents`
--

CREATE TABLE `quality_documents` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `file` varchar(255) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'active',
  `featured` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `quality_documents`
--

INSERT INTO `quality_documents` (`id`, `title`, `category`, `description`, `file`, `status`, `featured`, `created_at`) VALUES
(1, 'GIU Institutional Quality Assurance Policy', 'Policy', 'This policy outlines the university commitment to continuous quality improvement, academic excellence, institutional accountability, and student-centered learning.', NULL, 'active', 1, '2026-06-05 14:23:15'),
(2, 'National Accreditation Compliance Report 2025', 'Accreditation', 'Comprehensive report demonstrating compliance with national higher education standards and accreditation requirements.', NULL, 'active', 1, '2026-06-05 14:23:15'),
(3, 'GIU Strategic Plan 2025-2030', 'Strategic Plan', 'Five-year strategic plan focusing on academic excellence, research development, internationalization, and community engagement.', NULL, 'active', 1, '2026-06-05 14:23:15'),
(4, 'Academic Standards and Assessment Framework', 'Academic Standards', 'Framework defining academic quality benchmarks, grading standards, learning outcomes, and assessment procedures.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(5, 'Annual Quality Assurance Report 2025', 'Quality Report', 'Annual institutional performance review covering teaching quality, student success, research output, and operational effectiveness.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(6, 'Curriculum Review and Enhancement Framework', 'Curriculum Review', 'Guidelines for periodic curriculum review, industry alignment, program evaluation, and continuous academic improvement.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(7, 'Student Feedback and Evaluation Policy', 'Student Feedback', 'Policy governing student course evaluations, feedback collection, analysis, and implementation of improvement actions.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(8, 'Teaching Excellence Standards', 'Academic Standards', 'Standards for effective teaching, learning innovation, faculty development, and instructional quality assurance.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(9, 'Research Quality and Ethics Policy', 'Policy', 'Policy ensuring research integrity, ethical compliance, publication standards, and responsible conduct of research.', NULL, 'active', 0, '2026-06-05 14:23:15'),
(10, 'Institutional Risk Management Framework', 'Quality Report', 'Framework identifying institutional risks, mitigation strategies, governance mechanisms, and quality monitoring procedures.', NULL, 'active', 0, '2026-06-05 14:23:15');

-- --------------------------------------------------------

--
-- Table structure for table `research`
--

CREATE TABLE `research` (
  `id` int(11) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `content` longtext DEFAULT NULL,
  `author` varchar(150) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `published_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `category` varchar(100) DEFAULT NULL,
  `pdf_file` varchar(255) DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'published',
  `department` varchar(150) DEFAULT NULL,
  `keywords` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `research`
--

INSERT INTO `research` (`id`, `title`, `slug`, `description`, `content`, `author`, `image`, `published_date`, `created_at`, `category`, `pdf_file`, `featured`, `status`, `department`, `keywords`) VALUES
(2, 'Artificial Intelligence and Digital Learning in Somali Universities', 'artificial-intelligence-digital-learning-somali-universities', 'This study investigates how Artificial Intelligence can improve teaching, learning, student engagement, and academic administration in Somali universities.', 'Artificial Intelligence has become one of the most transformative technologies in modern education. Universities worldwide are increasingly adopting AI-powered systems to improve learning experiences and institutional efficiency.\r\n\r\nThis research examined the readiness of Somali universities to adopt AI technologies. Data was collected through surveys, interviews, and academic reviews involving students, lecturers, and administrators.\r\n\r\nThe findings indicate that AI can improve personalized learning, automate grading processes, enhance research productivity, and support institutional decision-making. Students reported improved engagement and access to educational resources through AI-powered learning systems.\r\n\r\nChallenges identified include limited infrastructure, insufficient faculty training, and financial constraints. The research recommends phased implementation of AI technologies, investment in digital infrastructure, and capacity-building programs for academic staff.\r\n\r\nThe study concludes that AI can significantly contribute to educational quality and institutional development when implemented strategically and ethically.', 'GIU Research Office', '6a197ecfa445f_1780055759.jpeg', '2026-05-29', '2026-05-29 11:39:07', 'Technology', 'cybersecurity-awareness.pdf', 1, 'published', 'Faculty of Computer Science', 'AI, Digital Learning, Higher Education, Somalia'),
(3, 'Cybersecurity Awareness Among University Students in Somalia', 'cybersecurity-awareness-university-students-somalia', 'This research evaluates cybersecurity awareness levels among university students and identifies major digital security threats.', 'Cybersecurity has become a critical concern as educational institutions increasingly depend on digital technologies.\r\n\r\nThis study assessed cybersecurity awareness among university students through questionnaires and interviews. The findings revealed that many students regularly use online services but possess limited knowledge of cybersecurity best practices.\r\n\r\nCommon vulnerabilities identified include weak passwords, phishing attacks, social engineering, and unsafe social media practices.\r\n\r\nThe study recommends integrating cybersecurity education into university curricula, conducting awareness campaigns, and implementing institutional security policies to protect students and university systems.\r\n\r\nResults demonstrate the need for stronger cybersecurity culture within higher education institutions.', 'Faculty of Computer Science', '6a197ebe8ad13_1780055742.jpeg', '2026-04-15', '2026-05-29 11:39:07', 'Cyber Security', 'elearning-platforms.pdf', 1, 'published', 'Faculty of Computer Science', 'Cybersecurity, Information Security, Students, Awareness'),
(4, 'Impact of E-Learning Platforms on Student Academic Performance', 'impact-elearning-platforms-student-performance', 'This research investigates how e-learning systems influence academic achievement and learning outcomes.', 'The rapid growth of digital education has significantly changed the delivery of academic programs.\r\n\r\nThis study analyzed the impact of e-learning platforms on university students. Data was gathered from students actively using online learning management systems.\r\n\r\nThe results showed improved academic performance, increased flexibility, and enhanced access to educational materials.\r\n\r\nHowever, challenges such as unreliable internet access, limited technical support, and digital literacy gaps were identified.\r\n\r\nThe study recommends increased investment in educational technology infrastructure and faculty development initiatives to maximize the benefits of e-learning.', 'Faculty of Education', '6a197eb1c6251_1780055729.jpeg', '2026-03-12', '2026-05-29 11:39:07', 'Education', 'youth-entrepreneurship.pdf', 0, 'published', 'Faculty of Education', 'E-Learning, Education Technology, Academic Performance'),
(5, 'Youth Entrepreneurship and Economic Development in Somalia', 'youth-entrepreneurship-economic-development-somalia', 'This study explores the role of youth entrepreneurship in economic growth and employment creation.', 'Entrepreneurship is increasingly recognized as a major contributor to economic development and job creation.\r\n\r\nThis research examined entrepreneurial activities among young people and their contribution to local economic growth.\r\n\r\nFindings indicate that entrepreneurial ventures create employment opportunities, stimulate innovation, and contribute to economic diversification.\r\n\r\nThe study identified major challenges including limited access to capital, inadequate business training, and market barriers.\r\n\r\nRecommendations include the establishment of entrepreneurship centers, startup incubators, and improved access to financing for young entrepreneurs.', 'Faculty of Business', '6a197e9b3dd17_1780055707.jpeg', '2026-02-20', '2026-05-29 11:39:07', 'Business', 'mobile-banking.pdf', 0, 'published', 'Faculty of Business Administration', 'Entrepreneurship, Youth Employment, Economic Development'),
(6, 'The Role of Mobile Banking in Financial Inclusion', 'role-mobile-banking-financial-inclusion', 'This research evaluates the contribution of mobile banking services to financial inclusion and economic participation.', 'Mobile banking has revolutionized financial services across developing countries by providing accessible and affordable financial solutions.\r\n\r\nThe study analyzed the adoption and impact of mobile banking services among underserved populations.\r\n\r\nResults demonstrated increased access to savings, payments, and financial transactions. Users reported improved financial management and economic participation.\r\n\r\nThe research recommends further expansion of digital financial services, consumer education, and supportive regulatory frameworks to strengthen financial inclusion.', 'Faculty of Economics', '6a197e76df737_1780055670.jpeg', '2026-01-25', '2026-05-29 11:39:07', 'Finance', 'climate-agriculture.pdf', 0, 'published', 'Faculty of Economics and Finance', 'Mobile Banking, Financial Inclusion, Digital Finance'),
(7, 'Climate Change and Sustainable Agriculture in the Horn of Africa', 'climate-change-sustainable-agriculture-horn-africa', 'This study investigates the effects of climate change on agricultural productivity and sustainable farming practices.', 'Climate change continues to threaten food security and agricultural production across the Horn of Africa.\r\n\r\nThis research examined the effects of changing weather patterns, droughts, and temperature increases on farming communities.\r\n\r\nFindings revealed declining crop yields, increased vulnerability among rural households, and growing pressure on natural resources.\r\n\r\nThe study highlights climate-smart agriculture, water conservation, and improved irrigation techniques as effective adaptation strategies.\r\n\r\nThe research recommends coordinated government policies, agricultural innovation, and investment in sustainable farming systems to improve long-term food security.', 'Faculty of Agriculture', '6a197e4d38da6_1780055629.jpeg', '2025-12-10', '2026-05-29 11:39:07', 'Agriculture', NULL, 1, 'published', 'Faculty of Agriculture', 'Climate Change, Agriculture, Sustainability, Food Security');

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `website_name` varchar(255) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `facebook` varchar(255) DEFAULT NULL,
  `instagram` varchar(255) DEFAULT NULL,
  `twitter` varchar(255) DEFAULT NULL,
  `linkedin` varchar(255) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `favicon` varchar(255) DEFAULT NULL,
  `hero_title` varchar(255) DEFAULT NULL,
  `hero_description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `admissions_email` varchar(255) DEFAULT NULL,
  `support_email` varchar(255) DEFAULT NULL,
  `youtube` varchar(255) DEFAULT NULL,
  `office_hours` varchar(255) DEFAULT NULL,
  `map_url` text DEFAULT NULL,
  `seo_title` varchar(255) DEFAULT NULL,
  `seo_description` text DEFAULT NULL,
  `maintenance_mode` tinyint(1) DEFAULT 0,
  `maintenance_message` text DEFAULT NULL,
  `maintenance_countdown` datetime DEFAULT NULL,
  `admissions_open` tinyint(1) DEFAULT 1,
  `application_fee` decimal(10,2) DEFAULT 0.00,
  `intake_year` varchar(20) DEFAULT NULL,
  `admission_deadline` date DEFAULT NULL,
  `auto_student_id` tinyint(1) DEFAULT 1,
  `student_id_prefix` varchar(20) DEFAULT 'GIU',
  `maintenance_title` varchar(255) DEFAULT NULL,
  `theme_mode` varchar(20) DEFAULT 'light',
  `primary_color` varchar(20) DEFAULT '#065F46',
  `secondary_color` varchar(20) DEFAULT '#0CACEF',
  `announcement_enabled` tinyint(1) DEFAULT 0,
  `announcement_text` text DEFAULT NULL,
  `smtp_host` varchar(255) DEFAULT NULL,
  `smtp_port` varchar(20) DEFAULT NULL,
  `smtp_username` varchar(255) DEFAULT NULL,
  `smtp_password` varchar(255) DEFAULT NULL,
  `analytics_enabled` tinyint(1) DEFAULT 1,
  `backup_frequency` varchar(20) DEFAULT 'daily',
  `site_name` varchar(255) DEFAULT NULL,
  `tagline` varchar(255) DEFAULT NULL,
  `footer_text` text DEFAULT NULL,
  `apply_link` varchar(255) DEFAULT '/admissions',
  `whatsapp` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `website_name`, `email`, `phone`, `address`, `facebook`, `instagram`, `twitter`, `linkedin`, `logo`, `favicon`, `hero_title`, `hero_description`, `created_at`, `admissions_email`, `support_email`, `youtube`, `office_hours`, `map_url`, `seo_title`, `seo_description`, `maintenance_mode`, `maintenance_message`, `maintenance_countdown`, `admissions_open`, `application_fee`, `intake_year`, `admission_deadline`, `auto_student_id`, `student_id_prefix`, `maintenance_title`, `theme_mode`, `primary_color`, `secondary_color`, `announcement_enabled`, `announcement_text`, `smtp_host`, `smtp_port`, `smtp_username`, `smtp_password`, `analytics_enabled`, `backup_frequency`, `site_name`, `tagline`, `footer_text`, `apply_link`, `whatsapp`) VALUES
(1, 'Gedo International University', 'info@giu.edu.so', '+252 61 3426430', 'Gedo, Somalia', '', '', '', '', 'logo_1779350867.png', NULL, 'Welcome to GIU', 'Empowering future leaders through quality education.', '2026-05-07 09:28:30', '', '', '', '24 Hours', '', '', '', 0, 'We are upgrading our university portal', '2026-05-20 07:43:00', 1, 50.00, '2026', '2026-06-05', 1, 'GIU', 'Website Under Maintenance', 'light', '#065F46', '#0CACEF', 1, 'Admissions are now open for 2026 intake.', '', '', 'admin@giu.edu.so', 'admin123', 1, 'daily', 'Gedo International University', 'Empowering future leaders through quality education.', 'Empowering future leaders through quality education.', '/admissions', '');

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `position` varchar(150) DEFAULT NULL,
  `department` varchar(150) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `qualification` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `facebook` varchar(255) DEFAULT NULL,
  `linkedin` varchar(255) DEFAULT NULL,
  `twitter` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`id`, `full_name`, `position`, `department`, `email`, `phone`, `bio`, `qualification`, `image`, `facebook`, `linkedin`, `twitter`, `status`, `created_at`) VALUES
(1, 'Dr. Ahmed Mohamed', 'Dean, Faculty of Computer Science', 'Computer Science', 'ahmed@giu.edu.so', '+252610000000', 'Experienced academic leader in computer science and information systems.', NULL, 'ahmed.jpg', NULL, NULL, NULL, 'active', '2026-05-14 14:00:38'),
(2, 'Ms. Fatima Ali', 'Lecturer, Midwifery', 'Health Sciences', 'fatima@giu.edu.so', '+252610000001', 'Lecturer specializing in maternal health and clinical practice.', NULL, 'fatima.jpg', NULL, NULL, NULL, 'active', '2026-05-14 14:00:38'),
(3, 'Mr. Abdi Omar', 'Lecturer, Business Administration', 'Business Administration', 'abdi@giu.edu.so', '+252610000002', 'Business and finance lecturer with strong academic experience.', 'BBS MASTER', 'abdi.jpg', '', '', '', 'active', '2026-05-14 14:00:38'),
(4, 'Ustad Mohamed Hassan', 'Lecturer, Sharia & Law', 'Sharia & Law', 'mohamed@giu.edu.so', '+252610000000', 'Lecturer specializing in Islamic law, legal writing and family law.', 'MA in Islamic Law', 'mohamed.jpg', NULL, NULL, NULL, 'active', '2026-05-14 14:23:44'),
(5, 'Ms. Hawo Aden', 'Lecturer, Education', 'Education', 'hawo@giu.edu.so', '+252610000000', 'Lecturer specializing in teaching methods, curriculum development and assessment.', 'MA Education', 'hawo.jpg', NULL, NULL, NULL, 'active', '2026-05-14 14:23:44'),
(6, 'Dr. Hassan Yusuf', 'Lecturer, Public Health', 'Health Sciences', 'hassan@giu.edu.so', '+252610000000', 'Lecturer specializing in epidemiology, community health and health promotion.', 'MPH Public Health', 'staff_1779880915_3286.jpeg', '', '', '', 'active', '2026-05-14 14:23:44');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `student_id` varchar(100) NOT NULL,
  `applicant_id` int(11) DEFAULT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `program` varchar(150) DEFAULT NULL,
  `status` enum('active','inactive','graduated','suspended') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `student_id`, `applicant_id`, `full_name`, `email`, `phone`, `program`, `status`, `created_at`) VALUES
(1, 'GIU-2026-STU-00018', NULL, 'hassam dahir abdi', 'unityaichat@gmail.com', '0617881112', 'Computer Science', 'active', '2026-05-12 17:55:04'),
(2, 'GIU-2026-STU-00012', NULL, 'Abdinasir Ali Mohamed', 'unityaichat@gmail.com', '0617881112', 'Business Administration', 'active', '2026-05-12 18:54:01'),
(7, 'GIU-2026-STU-69981', 19, 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Information Technology', 'active', '2026-05-15 19:40:34'),
(8, 'GIU-2026-STU-49298', 20, 'Dr. Hassan Yusuf Hassan', 'abhft@gmail.com', '+252610000000', 'Public Health', 'active', '2026-05-20 12:32:03'),
(9, 'GIU-2026-STU-05519', 1, 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', 'active', '2026-05-28 15:20:05');

-- --------------------------------------------------------

--
-- Table structure for table `student_life`
--

CREATE TABLE `student_life` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `category` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `members` varchar(100) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'active',
  `featured` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `content` longtext DEFAULT NULL,
  `objectives` longtext DEFAULT NULL,
  `benefits` longtext DEFAULT NULL,
  `activities` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `student_life`
--

INSERT INTO `student_life` (`id`, `title`, `slug`, `category`, `description`, `image`, `members`, `status`, `featured`, `created_at`, `content`, `objectives`, `benefits`, `activities`) VALUES
(1, 'GIU Technology & Innovation Club', 'giu-technology-innovation-club', 'Club', 'The Technology and Innovation Club empowers students to explore software development, artificial intelligence, cybersecurity, web development, and emerging technologies through workshops, hackathons, and innovation challenges.', 'student_life_6a1b3a85628b3.jpeg', '120 Members', 'active', 1, '2026-05-30 19:16:13', 'The GIU Technology and Innovation Club provides students with opportunities to develop practical technology skills through workshops, hackathons, seminars, and innovation challenges. Members work on software development projects, artificial intelligence applications, web platforms, mobile applications, and cybersecurity awareness initiatives. The club serves as a bridge between academic learning and industry expectations.', 'Develop practical technology skills\r\nEncourage innovation and creativity\r\nPromote teamwork and collaboration\r\nPrepare students for technology careers\r\nSupport entrepreneurship and startups', 'Real project experience\r\nProfessional networking\r\nLeadership opportunities\r\nIndustry exposure\r\nCertificates and recognition', 'Coding workshops\r\nHackathons\r\nAI seminars\r\nCybersecurity awareness programs\r\nTechnology exhibitions'),
(2, 'GIU Football Team', 'giu-football-team', 'Sport', 'The university football team represents GIU in inter-university tournaments and promotes teamwork, leadership, fitness, and sportsmanship among students.', 'student_life_6a1b3a57142a5.jpeg', '35 Players', 'active', 1, '2026-05-30 19:16:13', 'The GIU Football Team represents the university in regional and national sporting events. Students participate in regular training sessions, competitions, and sports development programs. The team promotes healthy lifestyles, discipline, teamwork, leadership, and university pride.', 'Promote physical fitness\r\nBuild teamwork and discipline\r\nRepresent the university\r\nEncourage sportsmanship\r\nDevelop leadership skills', 'Improved health\r\nLeadership development\r\nTeamwork skills\r\nCompetition experience\r\nUniversity representation', 'Training sessions\r\nInter-university tournaments\r\nFriendly matches\r\nSports festivals\r\nFitness programs'),
(3, 'Student Union Leadership Council', 'student-union-leadership-council', 'Leadership', 'The Student Union Leadership Council serves as the voice of students, organizing academic initiatives, student welfare programs, and leadership development activities.', 'student_life_6a1b3a400a469.jpeg', '15 Leaders', 'active', 1, '2026-05-30 19:16:13', 'The Student Union Leadership Council serves as the official representative body of students at GIU. It advocates for student interests, organizes campus initiatives, supports student welfare, and promotes leadership development among students from all faculties and departments.', 'Represent student interests\r\nPromote leadership skills\r\nSupport student welfare\r\nStrengthen university community\r\nEncourage active participation', 'Leadership experience\r\nCommunication skills\r\nNetworking opportunities\r\nDecision-making abilities\r\nPublic speaking development', 'Student meetings\r\nLeadership workshops\r\nAwareness campaigns\r\nUniversity forums\r\nCommunity engagement programs'),
(4, 'Community Service & Volunteer Program', 'community-service-volunteer-program', 'Community Service', 'Students participate in community outreach projects, environmental awareness campaigns, educational support programs, and humanitarian activities across Somalia.', 'student_life_6a1b3aca2e75a.jpeg', '80 Volunteers', 'active', 1, '2026-05-30 19:16:13', 'The Community Service and Volunteer Program encourages students to contribute positively to society through humanitarian activities, educational support projects, environmental initiatives, and community development programs. Students gain valuable experience while making meaningful contributions to their communities.', 'Promote social responsibility\r\nSupport local communities\r\nDevelop volunteer culture\r\nEncourage civic engagement\r\nBuild compassion and service', 'Community impact\r\nVolunteer experience\r\nPersonal growth\r\nLeadership development\r\nSocial responsibility', 'Community outreach\r\nEnvironmental campaigns\r\nSchool support programs\r\nVolunteer projects\r\nCharity initiatives'),
(5, 'Outstanding Graduate Success Story', 'outstanding-graduate-success-story', 'Success Story', 'Our graduates continue to excel in technology, healthcare, business, education, and public service sectors. This success story highlights alumni achievements and career growth after graduation.', 'student_life_6a1b3aa7df211.jpeg', 'Featured Alumni', 'active', 1, '2026-05-30 19:16:13', 'GIU graduates continue to achieve success in technology, healthcare, education, business, and public service sectors. This section highlights the accomplishments of alumni who have demonstrated excellence in their careers and contributed significantly to their communities and professions.', 'Celebrate alumni achievements\r\nInspire current students\r\nPromote career development\r\nStrengthen alumni relations\r\nShowcase university impact', 'Career inspiration\r\nMentorship opportunities\r\nProfessional networking\r\nIndustry insights\r\nMotivation for students', 'Alumni talks\r\nCareer mentoring\r\nSuccess story publications\r\nNetworking events\r\nProfessional development sessions'),
(6, 'Modern Computer Laboratory', 'modern-computer-laboratory', 'Facility', 'GIU provides modern computer laboratories equipped with high-speed internet, programming tools, networking equipment, and digital learning resources to support practical education.', 'computer-lab.jpg', '150 Workstations', 'active', 1, '2026-05-30 19:16:13', 'The Modern Computer Laboratory at GIU provides students with access to advanced computing facilities, software tools, internet connectivity, and practical learning environments. The laboratory supports academic programs in computer science, information technology, business analytics, and digital innovation.', 'Support practical learning\r\nProvide modern technology access\r\nEnhance digital skills\r\nSupport research activities\r\nPromote innovation', 'Hands-on learning\r\nTechnology access\r\nResearch opportunities\r\nDigital competency\r\nCareer preparation', 'Programming labs\r\nResearch projects\r\nSoftware training\r\nDigital literacy workshops\r\nTechnology demonstrations'),
(7, 'Entrepreneurship & Innovation Hub', NULL, 'Innovation', 'Supporting student startups, business ideas, innovation projects and entrepreneurship development.', NULL, '75 Students', 'active', 1, '2026-06-01 11:40:00', NULL, NULL, NULL, NULL),
(8, 'Debate & Public Speaking Society', NULL, 'Club', 'Developing communication, leadership, critical thinking and public speaking skills.', NULL, '60 Students', 'active', 1, '2026-06-01 11:40:00', NULL, NULL, NULL, NULL),
(9, 'Student Ambassador Program', NULL, 'Leadership', 'Representing GIU during events, conferences, outreach and admissions activities.', NULL, '30 Ambassadors', 'active', 1, '2026-06-01 11:40:33', NULL, NULL, NULL, NULL),
(10, 'Health & Wellness Center', NULL, 'Facility', 'Providing health awareness, counseling and wellness support services.', NULL, 'University Wide', 'active', 1, '2026-06-01 11:40:33', NULL, NULL, NULL, NULL),
(11, 'Library & Learning Commons', NULL, 'Facility', 'Digital and physical learning resources supporting research and academic excellence.', NULL, '5000+ Resources', 'active', 1, '2026-06-01 11:41:12', NULL, NULL, NULL, NULL),
(12, 'International Students Office', NULL, 'Support Services', 'Supporting international students with academic, cultural and social integration.', NULL, 'International Community', 'active', 1, '2026-06-01 11:41:12', NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `testimonials`
--

CREATE TABLE `testimonials` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) DEFAULT NULL,
  `position` varchar(150) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `rating` int(11) DEFAULT 5,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonials`
--

INSERT INTO `testimonials` (`id`, `full_name`, `position`, `message`, `image`, `rating`, `status`, `created_at`) VALUES
(1, 'Amina Mohamed', 'Computer Science Student', 'GIU has given me practical skills, confidence, and a strong academic foundation for my future career.', '', 5, 'active', '2026-05-25 17:57:42'),
(2, 'Ahmed Hassan', 'Business Administration Student', 'The lecturers, modern learning environment, and academic support at GIU helped me grow professionally.', '', 5, 'active', '2026-05-25 17:57:42'),
(3, 'Fatima Ali', 'Health Sciences Student', 'I am proud to study at GIU because the university focuses on quality education and real community impact.', '', 5, 'active', '2026-05-25 17:57:42');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('super_admin','admin','editor','staff') DEFAULT 'admin',
  `profile_image` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `full_name`, `email`, `password`, `role`, `profile_image`, `status`, `created_at`) VALUES
(1, 'Super Admin', 'admin@giu.edu.so', '$2y$10$5/r.yZ.xUJXf4dUXHv72aedt3J9Y7t71W6Gcx3NdJXubRW2RW4HSi', 'super_admin', NULL, 'active', '2026-05-08 08:11:33');

-- --------------------------------------------------------

--
-- Table structure for table `website_settings`
--

CREATE TABLE `website_settings` (
  `id` int(11) NOT NULL,
  `site_name` varchar(255) DEFAULT 'Gedo International University',
  `tagline` varchar(255) DEFAULT 'Excellence Through Knowledge',
  `logo` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT 'info@giu.edu.so',
  `phone` varchar(100) DEFAULT '+252 61 0000000',
  `whatsapp` varchar(100) DEFAULT '+252610000000',
  `address` varchar(255) DEFAULT 'Gedo, Somalia',
  `facebook` varchar(255) DEFAULT NULL,
  `twitter` varchar(255) DEFAULT NULL,
  `linkedin` varchar(255) DEFAULT NULL,
  `instagram` varchar(255) DEFAULT NULL,
  `footer_text` text DEFAULT NULL,
  `apply_link` varchar(255) DEFAULT '/admissions',
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `website_settings`
--

INSERT INTO `website_settings` (`id`, `site_name`, `tagline`, `logo`, `email`, `phone`, `whatsapp`, `address`, `facebook`, `twitter`, `linkedin`, `instagram`, `footer_text`, `apply_link`, `updated_at`) VALUES
(1, 'Gedo International University', 'Excellence Through Knowledge', NULL, 'info@giu.edu.so', '+252 61 3426430', '+252613426430', 'Gedo, Somalia', '', '', '', '', '© 2026 Gedo International University. All rights reserved.', '/admissions', '2026-05-16 19:56:42');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alumni`
--
ALTER TABLE `alumni`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `alumni_mentors`
--
ALTER TABLE `alumni_mentors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `applicants`
--
ALTER TABLE `applicants`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `application_id` (`application_id`);

--
-- Indexes for table `applicant_timeline`
--
ALTER TABLE `applicant_timeline`
  ADD PRIMARY KEY (`id`),
  ADD KEY `applicant_id` (`applicant_id`);

--
-- Indexes for table `career_applications`
--
ALTER TABLE `career_applications`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `career_services`
--
ALTER TABLE `career_services`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `employer_partners`
--
ALTER TABLE `employer_partners`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `event_registrations`
--
ALTER TABLE `event_registrations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `event_id` (`event_id`);

--
-- Indexes for table `faculties`
--
ALTER TABLE `faculties`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `faqs`
--
ALTER TABLE `faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gallery`
--
ALTER TABLE `gallery`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_settings`
--
ALTER TABLE `home_settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_sliders`
--
ALTER TABLE `home_sliders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `news`
--
ALTER TABLE `news`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `programs`
--
ALTER TABLE `programs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `quality_documents`
--
ALTER TABLE `quality_documents`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `research`
--
ALTER TABLE `research`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `student_id` (`student_id`),
  ADD KEY `applicant_id` (`applicant_id`);

--
-- Indexes for table `student_life`
--
ALTER TABLE `student_life`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `testimonials`
--
ALTER TABLE `testimonials`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `website_settings`
--
ALTER TABLE `website_settings`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `alumni`
--
ALTER TABLE `alumni`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `alumni_mentors`
--
ALTER TABLE `alumni_mentors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `applicants`
--
ALTER TABLE `applicants`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `applicant_timeline`
--
ALTER TABLE `applicant_timeline`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `career_applications`
--
ALTER TABLE `career_applications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `career_services`
--
ALTER TABLE `career_services`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `employer_partners`
--
ALTER TABLE `employer_partners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `event_registrations`
--
ALTER TABLE `event_registrations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `faculties`
--
ALTER TABLE `faculties`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `faqs`
--
ALTER TABLE `faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `gallery`
--
ALTER TABLE `gallery`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `home_sliders`
--
ALTER TABLE `home_sliders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `news`
--
ALTER TABLE `news`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `programs`
--
ALTER TABLE `programs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `quality_documents`
--
ALTER TABLE `quality_documents`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `research`
--
ALTER TABLE `research`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `student_life`
--
ALTER TABLE `student_life`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `website_settings`
--
ALTER TABLE `website_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `applicant_timeline`
--
ALTER TABLE `applicant_timeline`
  ADD CONSTRAINT `applicant_timeline_ibfk_1` FOREIGN KEY (`applicant_id`) REFERENCES `applicants` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `event_registrations`
--
ALTER TABLE `event_registrations`
  ADD CONSTRAINT `event_registrations_ibfk_1` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_ibfk_1` FOREIGN KEY (`applicant_id`) REFERENCES `applicants` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
