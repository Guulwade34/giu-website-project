<?php
require_once "../config/cors.php";
require_once "../config/database.php";
require_once "../helpers/response.php";

try {

    $applicants = $pdo->query("SELECT COUNT(*) as total FROM applicants")->fetch();
    $programs = $pdo->query("SELECT COUNT(*) as total FROM programs")->fetch();
    $news = $pdo->query("SELECT COUNT(*) as total FROM news")->fetch();
    $events = $pdo->query("SELECT COUNT(*) as total FROM events")->fetch();
    $staff = $pdo->query("SELECT COUNT(*) as total FROM staff")->fetch();

    successResponse("Dashboard stats fetched", [
        "applicants" => $applicants["total"],
        "programs" => $programs["total"],
        "news" => $news["total"],
        "events" => $events["total"],
        "staff" => $staff["total"]
    ]);

} catch (Exception $e) {
    errorResponse("Dashboard error", 500, $e->getMessage());
}