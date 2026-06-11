<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;
$status = trim($data["status"] ?? "read");

if (!$id) {
    error("Message ID is required", 400);
}

$stmt = $pdo->prepare("
    UPDATE contact_messages
    SET status = :status
    WHERE id = :id
");

$stmt->execute([
    ":status" => $status,
    ":id" => $id,
]);

success([], "Message updated successfully");