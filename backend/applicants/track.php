<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$application_id =
    trim($_GET['application_id'] ?? '');

if (empty($application_id)) {
    error("Application ID required");
}

$stmt = $pdo->prepare("
    SELECT *
    FROM applicants
    WHERE application_id = ?
    LIMIT 1
");

$stmt->execute([$application_id]);

$applicant = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$applicant) {
    error("Application not found");
}

success($applicant);