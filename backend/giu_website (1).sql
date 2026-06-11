-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 16, 2026 at 12:20 PM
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
(1, 'GIU-2026-DD91F8', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Public Health', NULL, NULL, NULL, 'fg', '1778150682_69fc6d1a28765.png', 'pending', '2026-05-07 10:44:42'),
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
(19, 'GIU-2026-0677B1', 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Information Technology', NULL, NULL, NULL, '', '1778873956_6a077664164bd.png', '', '2026-05-15 19:39:16');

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
(6, 'Graduation Ceremony 2026', 'graduation-ceremony-2026', 'A formal graduation ceremony celebrating the achievements of GIU students and the completion of their academic journey.', 'Gedo International University will celebrate the Graduation Ceremony 2026 with students, families, faculty, and guests. The ceremony will include speeches, awards, certificate presentations, and recognition of outstanding graduates.', NULL, 'Ceremony', 'GIU Main Auditorium', '2026-06-28', NULL, NULL, '10:00 AM - 01:00 PM', 0, NULL, NULL, 1, 'published', '2026-05-15 09:06:37'),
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
(3, 14, 'hassan ali rooble', 'unityaichat@gmail.com', '06125874', 'qeewwwwwwwwww', '2026-05-15 10:45:44');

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
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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
  `title` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `media_type` enum('image','video','youtube') DEFAULT 'image',
  `file_name` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `featured` tinyint(1) DEFAULT 0,
  `status` enum('draft','published') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gallery`
--

INSERT INTO `gallery` (`id`, `title`, `image`, `category`, `media_type`, `file_name`, `description`, `featured`, `status`, `created_at`) VALUES
(1, 'GIU Main Campus View', NULL, 'Campus', 'image', 'campus-1.jpg', 'Modern aerial view of Gedo International University main campus and academic buildings.', 1, 'published', '2026-05-15 15:06:03'),
(2, 'Computer Science Lab Session', NULL, 'Students', 'image', 'students-lab.jpg', 'Students attending practical programming and networking laboratory session.', 1, 'published', '2026-05-15 15:06:03'),
(3, 'GIU Graduation Ceremony 2026', NULL, 'Graduation', 'image', 'graduation-2026.jpg', 'Official GIU graduation ceremony celebrating academic excellence and student achievement.', 1, 'published', '2026-05-15 15:06:03'),
(4, 'Medical Faculty Practical Training', NULL, 'Research', 'image', 'medical-training.jpg', 'Medical students participating in practical anatomy and laboratory research training.', 0, 'published', '2026-05-15 15:06:03'),
(5, 'Annual University Conference', NULL, 'Conference', 'image', 'conference-2026.jpg', 'International academic conference hosted by GIU with researchers and lecturers.', 1, 'published', '2026-05-15 15:06:03'),
(6, 'GIU Football Tournament', NULL, 'Sports', 'image', 'sports-football.jpg', 'Students participating in the annual GIU football competition and sports activities.', 0, 'published', '2026-05-15 15:06:03'),
(7, 'University Innovation Exhibition', NULL, 'Events', 'image', 'innovation-expo.jpg', 'Students showcasing innovative technology and business startup ideas.', 1, 'published', '2026-05-15 15:06:03'),
(8, 'Library and Study Area', NULL, 'Campus', 'image', 'library.jpg', 'Modern university library environment designed for academic excellence and research.', 0, 'published', '2026-05-15 15:06:03'),
(9, 'Engineering Faculty Workshop', NULL, 'Research', 'image', 'engineering-workshop.jpg', 'Engineering students conducting robotics and electronics practical workshop.', 0, 'published', '2026-05-15 15:06:03'),
(10, 'GIU Student Orientation', NULL, 'Events', 'image', 'orientation.jpg', 'Welcoming newly admitted students during orientation and registration week.', 1, 'published', '2026-05-15 15:06:03'),
(11, 'Women in Technology Seminar', NULL, 'Conference', 'image', 'women-tech.jpg', 'Professional seminar discussing women leadership and innovation in technology.', 0, 'published', '2026-05-15 15:06:03'),
(12, 'Campus Evening View', NULL, 'Campus', 'image', 'campus-night.jpg', 'Beautiful evening atmosphere at Gedo International University campus.', 0, 'published', '2026-05-15 15:06:03'),
(13, 'Research Presentation Day', NULL, 'Research', 'image', 'research-day.jpg', 'Students presenting scientific and academic research projects.', 1, 'published', '2026-05-15 15:06:03'),
(14, 'GIU Basketball Championship', NULL, 'Sports', 'image', 'basketball.jpg', 'University basketball championship competition among faculties.', 0, 'published', '2026-05-15 15:06:03'),
(15, 'International Students Gathering', NULL, 'Students', 'image', 'international-students.jpg', 'International students cultural gathering and networking session.', 0, 'published', '2026-05-15 15:06:03'),
(16, 'Faculty Leadership Meeting', NULL, 'Conference', 'image', 'faculty-meeting.jpg', 'University administration and faculty strategic leadership meeting.', 0, 'published', '2026-05-15 15:06:03'),
(17, 'ICT Training Workshop', NULL, 'Events', 'image', 'ict-training.jpg', 'Hands-on ICT and cybersecurity professional training workshop.', 1, 'published', '2026-05-15 15:06:03'),
(18, 'Campus Mosque and Prayer Area', NULL, 'Campus', 'image', 'campus-mosque.jpg', 'Peaceful GIU mosque and Islamic student prayer facilities.', 0, 'published', '2026-05-15 15:06:03'),
(19, 'Business Faculty Presentation', NULL, 'Students', 'image', 'business-presentation.jpg', 'Business students presenting entrepreneurship and finance projects.', 0, 'published', '2026-05-15 15:06:03'),
(20, 'GIU Community Development Program', NULL, 'Events', 'image', 'community-program.jpg', 'University outreach and community development activities in Gedo region.', 1, 'published', '2026-05-15 15:06:03');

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
(8, 'Bachelor of Education', 'bachelor-of-education', 'Education', '4 Years', 'Teaching, learning, and academic development', '1778355838_69ff8e7e4efa8.jpg', 'active', '2026-05-09 17:23:13', 'Bachelor of Education', '', '', 'Education', '', '', 'Teaching, learning, and academic development', '', '', '4 Years', '', '', '540', '', '');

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
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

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
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `website_name`, `email`, `phone`, `address`, `facebook`, `instagram`, `twitter`, `linkedin`, `logo`, `favicon`, `hero_title`, `hero_description`, `created_at`) VALUES
(1, 'Gedo International University', 'info@giu.edu.so', '+252 61 3426430', 'Gedo, Somalia', NULL, NULL, NULL, NULL, NULL, NULL, 'Welcome to GIU', 'Empowering future leaders through quality education.', '2026-05-07 09:28:30');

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
(1, 'Dr. Ahmed Mohamed', 'Dean, Faculty of Computer Science', 'Computer Science', 'ahmed@giu.edu.so', '+252610000000', 'Experienced academic leader in computer science and information systems.', NULL, NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:00:38'),
(2, 'Ms. Fatima Ali', 'Lecturer, Midwifery', 'Health Sciences', 'fatima@giu.edu.so', '+252610000001', 'Lecturer specializing in maternal health and clinical practice.', NULL, NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:00:38'),
(3, 'Mr. Abdi Omar', 'Lecturer, Business Administration', 'Business Administration', 'abdi@giu.edu.so', '+252610000002', 'Business and finance lecturer with strong academic experience.', NULL, NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:00:38'),
(4, 'Ustad Mohamed Hassan', 'Lecturer, Sharia & Law', 'Sharia & Law', 'mohamed@giu.edu.so', '+252610000000', 'Lecturer specializing in Islamic law, legal writing and family law.', 'MA in Islamic Law', NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:23:44'),
(5, 'Ms. Hawo Aden', 'Lecturer, Education', 'Education', 'hawo@giu.edu.so', '+252610000000', 'Lecturer specializing in teaching methods, curriculum development and assessment.', 'MA Education', NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:23:44'),
(6, 'Dr. Hassan Yusuf', 'Lecturer, Public Health', 'Health Sciences', 'hassan@giu.edu.so', '+252610000000', 'Lecturer specializing in epidemiology, community health and health promotion.', 'MPH Public Health', NULL, NULL, NULL, NULL, 'active', '2026-05-14 14:23:44');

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
(7, 'GIU-2026-STU-69981', 19, 'Unity Ai chat', 'unityaichat@gmail.com', '0617001113', 'Information Technology', 'active', '2026-05-15 19:40:34');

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
(1, 'Gedo International University', 'Excellence Through Knowledge', NULL, 'info@giu.edu.so', '+252 61 0000000', '+252610000000', 'Gedo, Somalia', NULL, NULL, NULL, NULL, '© 2026 Gedo International University. All rights reserved.', '/admissions', '2026-05-15 08:15:43');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `alumni`
--
ALTER TABLE `alumni`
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
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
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
-- AUTO_INCREMENT for table `applicants`
--
ALTER TABLE `applicants`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `applicant_timeline`
--
ALTER TABLE `applicant_timeline`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `event_registrations`
--
ALTER TABLE `event_registrations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `faculties`
--
ALTER TABLE `faculties`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `faqs`
--
ALTER TABLE `faqs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `gallery`
--
ALTER TABLE `gallery`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `news`
--
ALTER TABLE `news`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `programs`
--
ALTER TABLE `programs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `research`
--
ALTER TABLE `research`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `testimonials`
--
ALTER TABLE `testimonials`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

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
