<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") exit;

ini_set("display_errors", 0);
error_reporting(E_ALL);

try {
    require_once "../config/database.php";

    $id = $_POST["id"] ?? null;

    if (!$id) {
        throw new Exception("Slider ID is required");
    }

    $stmt = $pdo->prepare("DELETE FROM home_sliders WHERE id = :id");
    $stmt->execute([":id" => $id]);

    echo json_encode([
        "success" => true,
        "message" => "Slider deleted successfully"
    ]);
} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}