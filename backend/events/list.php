<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$status = $_GET["status"] ?? "";

$sql = "SELECT * FROM events";

if ($status === "published") {
    $sql .= " WHERE status = 'published'";
}

$sql .= " ORDER BY event_date DESC, id DESC";

$stmt = $pdo->query($sql);

success($stmt->fetchAll(PDO::FETCH_ASSOC), "Events loaded successfully");