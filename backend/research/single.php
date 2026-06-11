<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {
    $id = $_GET["id"] ?? null;

    if (!$id) {
        error("Research ID or slug is required", 400);
    }

    $stmt = $pdo->prepare("
        SELECT *
        FROM research
        WHERE id = :id OR slug = :slug
        LIMIT 1
    ");

    $stmt->execute([
        ":id" => is_numeric($id) ? $id : 0,
        ":slug" => $id
    ]);

    $research = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$research) {
        error("Research not found", 404);
    }

    success($research, "Research loaded successfully");

} catch (PDOException $e) {
    error($e->getMessage(), 500);
}