<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {
    $stmt = $pdo->query("
        SELECT *
        FROM students
        ORDER BY id DESC
    ");

    $students = $stmt->fetchAll(PDO::FETCH_ASSOC);

    success($students, "Students loaded successfully");

} catch (PDOException $e) {
    error($e->getMessage(), 500);
}