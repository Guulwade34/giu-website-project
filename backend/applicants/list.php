<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$stmt = $pdo->query("
    SELECT *
    FROM applicants
    WHERE LOWER(status) != 'converted'
    ORDER BY id DESC
");

$applicants = $stmt->fetchAll(PDO::FETCH_ASSOC);

success($applicants);