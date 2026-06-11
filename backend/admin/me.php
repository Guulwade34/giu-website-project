<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$stmt = $pdo->prepare("
    SELECT id, full_name, email, role
    FROM users
    WHERE id = ?
");

$stmt->execute([$_SESSION['admin_id']]);

$user = $stmt->fetch(PDO::FETCH_ASSOC);

success($user);