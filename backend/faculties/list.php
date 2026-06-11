<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {

    $stmt = $pdo->prepare("
        SELECT *
        FROM faculties
        WHERE status = 'active'
        ORDER BY sort_order ASC, id DESC
    ");

    $stmt->execute();

    $faculties = $stmt->fetchAll(PDO::FETCH_ASSOC);

    success($faculties);

} catch (PDOException $e) {

    error($e->getMessage(), 500);

}