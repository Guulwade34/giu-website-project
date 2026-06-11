<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$stmt = $pdo->query("
    SELECT *
    FROM programs
    ORDER BY id DESC
");

$programs = $stmt->fetchAll(PDO::FETCH_ASSOC);

success($programs);