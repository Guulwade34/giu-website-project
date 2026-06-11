<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? "";
$status = $data["status"] ?? "pending";

try {
    if (!$id) {
        throw new Exception("Application ID is required");
    }

    $allowed = ["pending", "reviewed", "accepted", "rejected"];

    if (!in_array($status, $allowed)) {
        throw new Exception("Invalid status");
    }

    $stmt = $pdo->prepare("
        UPDATE career_applications
        SET status = ?
        WHERE id = ?
    ");

    $stmt->execute([$status, $id]);

    echo json_encode([
        "success" => true,
        "message" => "Application status updated"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}