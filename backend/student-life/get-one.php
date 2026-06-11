<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "../config/database.php";

$id = $_GET["id"] ?? "";

try {
    $stmt = $pdo->prepare("
        SELECT *
        FROM student_life
        WHERE id = ?
        LIMIT 1
    ");

    $stmt->execute([$id]);

    echo json_encode([
        "success" => true,
        "data" => $stmt->fetch(PDO::FETCH_ASSOC)
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}