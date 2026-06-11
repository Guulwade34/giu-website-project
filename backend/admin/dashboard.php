<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$applicants =
    $pdo->query("SELECT COUNT(*) FROM applicants")
        ->fetchColumn();

$news =
    $pdo->query("SELECT COUNT(*) FROM news")
        ->fetchColumn();

$events =
    $pdo->query("SELECT COUNT(*) FROM events")
        ->fetchColumn();

$staff =
    $pdo->query("SELECT COUNT(*) FROM staff")
        ->fetchColumn();

success([
    "applicants" => $applicants,
    "news" => $news,
    "events" => $events,
    "staff" => $staff
]);