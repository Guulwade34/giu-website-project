<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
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

$full_name = $_POST["full_name"] ?? "";
$position = $_POST["position"] ?? "";
$message = $_POST["message"] ?? "";
$rating = $_POST["rating"] ?? 5;
$status = $_POST["status"] ?? "active";

$imageName = "";

if (isset($_FILES["image"])) {

    $file = $_FILES["image"];

    if ($file["tmp_name"]) {

        $ext = pathinfo($file["name"], PATHINFO_EXTENSION);

        $imageName = "testimonial_" . time() . "." . $ext;

        move_uploaded_file(
            $file["tmp_name"],
            "../uploads/testimonials/" . $imageName
        );
    }
}

$stmt = $conn->prepare("
    INSERT INTO testimonials
    (
        full_name,
        position,
        message,
        image,
        rating,
        status
    )
    VALUES (?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "ssssis",
    $full_name,
    $position,
    $message,
    $imageName,
    $rating,
    $status
);

if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Testimonial created successfully"
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}