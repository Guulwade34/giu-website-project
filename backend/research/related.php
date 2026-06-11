<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

require_once "../config/database.php";

$currentId = $_GET["id"] ?? 0;
$category = $_GET["category"] ?? "";

$stmt = $pdo->prepare("
SELECT id,title,slug,category,image,published_date
FROM research
WHERE category = ?
AND id != ?
LIMIT 3
");

$stmt->execute([$category,$currentId]);

echo json_encode([
    "success" => true,
    "data" => $stmt->fetchAll(PDO::FETCH_ASSOC)
]);