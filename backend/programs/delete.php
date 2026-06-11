<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;

if (!$id) {
    error("Program ID required");
}

$stmt = $pdo->prepare("SELECT image FROM programs WHERE id = ?");
$stmt->execute([$id]);
$program = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$program) {
    error("Program not found");
}

if (!empty($program["image"])) {
    $imagePath = "../uploads/programs/" . $program["image"];

    if (file_exists($imagePath)) {
        unlink($imagePath);
    }
}

$stmt = $pdo->prepare("DELETE FROM programs WHERE id = ?");
$stmt->execute([$id]);

success([], "Program deleted successfully");