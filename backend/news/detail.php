<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

ini_set("display_errors", 0);
error_reporting(E_ALL);

try {
    require_once "../config/database.php";

    $id = $_GET["id"] ?? null;

    if (!$id) {
        throw new Exception("News ID is required");
    }

    $stmt = $pdo->prepare("
        SELECT *
        FROM news
        WHERE id = :id
        LIMIT 1
    ");

    $stmt->execute([
        ":id" => $id
    ]);

    $news = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$news) {
        throw new Exception("News article not found");
    }

    $related = $pdo->prepare("
        SELECT id, title, excerpt, image, category, created_at
        FROM news
        WHERE id != :id
        AND status = 'published'
        ORDER BY id DESC
        LIMIT 3
    ");

    $related->execute([
        ":id" => $id
    ]);

    echo json_encode([
        "success" => true,
        "data" => $news,
        "related" => $related->fetchAll(PDO::FETCH_ASSOC)
    ]);

} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}