<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;

if (!$id) {
    error("News ID is required", 400);
}

$stmt = $pdo->prepare("DELETE FROM news WHERE id = :id");
$stmt->execute([":id" => $id]);

success([], "News deleted successfully");