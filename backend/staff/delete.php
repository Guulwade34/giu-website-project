<?php
require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;

if (!$id) {
    error("Staff ID is required", 400);
}

$stmt = $pdo->prepare("DELETE FROM staff WHERE id = :id");
$stmt->execute([":id" => $id]);

success(null, "Staff deleted successfully");