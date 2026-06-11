<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$conn = new mysqli(
    "localhost",
    "root",
    "",
    "giu_website"
);

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$event_id = $data["event_id"] ?? "";
$full_name = trim($data["full_name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$message = trim($data["message"] ?? "");

if (
    empty($event_id) ||
    empty($full_name) ||
    empty($email) ||
    empty($phone)
) {
    echo json_encode([
        "success" => false,
        "message" => "Please fill all required fields"
    ]);
    exit;
}

$check = $conn->prepare("
    SELECT id
    FROM event_registrations
    WHERE event_id = ?
    AND email = ?
");

$check->bind_param(
    "is",
    $event_id,
    $email
);

$check->execute();

$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "You already registered"
    ]);
    exit;
}

$stmt = $conn->prepare("
    INSERT INTO event_registrations
    (
        event_id,
        full_name,
        email,
        phone,
        message
    )
    VALUES (?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "issss",
    $event_id,
    $full_name,
    $email,
    $phone,
    $message
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Registration successful"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}