-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 27, 2026 at 01:36 AM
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
-- Database: `assignment_7`
--

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `content` text DEFAULT NULL,
  `postId` int(11) NOT NULL,
  `userId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `content`, `postId`, `userId`, `createdAt`, `updatedAt`) VALUES
(1, 'this is the first comment', 2, 1, '2026-01-26 04:38:31', '2026-01-26 04:38:31'),
(2, 'updated', 2, 1, '2026-01-26 04:38:31', '2026-01-26 05:02:49'),
(3, 'Congratulations', 2, 1, '2026-01-26 04:38:31', '2026-01-26 04:38:31'),
(4, 'wish you all the best', 2, 1, '2026-01-26 04:38:31', '2026-01-26 04:38:31'),
(7, NULL, 6, 1, '2026-01-26 05:38:42', '2026-01-26 05:38:42'),
(8, NULL, 4, 1, '2026-01-26 05:39:00', '2026-01-26 05:39:00');

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `title` varchar(50) NOT NULL,
  `content` text DEFAULT NULL,
  `userId` int(11) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `title`, `content`, `userId`, `createdAt`, `updatedAt`) VALUES
(2, 'second post', 'Hello world', 1, '2026-01-26 02:49:36', '2026-01-26 02:49:36'),
(3, 'first post', 'Hello world', 1, '2026-01-26 02:51:24', '2026-01-26 02:51:24'),
(4, 'second post', 'Hello world second', 1, '2026-01-26 02:51:51', '2026-01-26 02:51:51'),
(5, 'second post', 'Hello world second', 1, '2026-01-26 02:54:37', '2026-01-26 02:54:37'),
(6, 'second post', 'Hello world second', 1, '2026-01-26 02:54:39', '2026-01-26 02:54:39'),
(7, 'second post', 'Hello world second', 1, '2026-01-26 02:54:41', '2026-01-26 02:54:41');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(200) DEFAULT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'Ali', 'ali@gmail.com', '01265649', 'user', '2026-01-23 23:50:47', '2026-01-24 01:58:53'),
(2, 'Shehab', 'shehab99@gmail.com', '01265649', 'user', '2026-01-23 23:51:31', '2026-01-24 02:00:30'),
(4, 'Sara', 'Sara@gmail.com', '01265649', 'user', '2026-01-24 02:01:12', '2026-01-24 02:02:46'),
(5, 'Menna', 'Menna@gmail.com', '01265649', 'user', '2026-01-24 02:03:01', '2026-01-24 02:03:01'),
(11, 'Gareeb', 'Gareeb@gmail.com', '011112485', 'user', '2026-01-27 00:13:02', '2026-01-27 00:21:30'),
(12, 'Mohamed', 'Mohamed@gmail.com', '01411155112', 'user', '2026-01-27 00:13:50', '2026-01-27 00:13:50');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `postId` (`postId`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `userId` (`userId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`postId`) REFERENCES `posts` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
