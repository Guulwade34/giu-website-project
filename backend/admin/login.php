<?php

session_start();

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');

if (!$email || !$password) {
    error("Email and password required");
}

$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
$stmt->execute([$email]);

$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    error("Email not found: " . $email);
}

if (!password_verify($password, $user['password'])) {
    error("Password does not match. You typed: " . $password);
}

$_SESSION['admin_id'] = $user['id'];

unset($user['password']);

success($user, "Login successful");