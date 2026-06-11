<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'] ?? null;

if (!$id) {
    error("Applicant ID required");
}

$stmt = $pdo->prepare("
    DELETE FROM applicants
    WHERE id = ?
");

$stmt->execute([$id]);

success([], "Applicant deleted successfully");