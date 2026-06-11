<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$stmt = $pdo->query("
    SELECT *
    FROM contact_messages
    ORDER BY id DESC
");

success(
    $stmt->fetchAll(PDO::FETCH_ASSOC),
    "Messages loaded successfully"
);