<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") exit;

require_once "../config/database.php";

$id = $_GET["id"] ?? "";

try {
    $stmt = $pdo->prepare("SELECT * FROM research WHERE id = ? OR slug = ? LIMIT 1");
    $stmt->execute([$id, $id]);
    $research = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => (bool) $research,
        "message" => $research ? "Research loaded successfully" : "Research not found",
        "data" => $research
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}