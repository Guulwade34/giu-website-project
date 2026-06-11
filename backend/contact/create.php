<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$full_name = trim($data["full_name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$subject = trim($data["subject"] ?? "");
$message = trim($data["message"] ?? "");

if (
    $full_name === "" ||
    $email === "" ||
    $subject === "" ||
    $message === ""
) {
    error("All required fields must be filled", 400);
}

$stmt = $pdo->prepare("
    INSERT INTO contact_messages (
        full_name,
        email,
        phone,
        subject,
        message
    ) VALUES (
        :full_name,
        :email,
        :phone,
        :subject,
        :message
    )
");

$stmt->execute([
    ":full_name" => $full_name,
    ":email" => $email,
    ":phone" => $phone,
    ":subject" => $subject,
    ":message" => $message,
]);

success([], "Message sent successfully");