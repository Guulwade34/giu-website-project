<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") exit;

$conn = new mysqli("localhost", "root", "", "giu_website");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit;
}

$full_name = $_POST["full_name"] ?? "";
$program = $_POST["program"] ?? "";
$graduation_year = $_POST["graduation_year"] ?? "";
$company = $_POST["company"] ?? "";
$position_title = $_POST["position_title"] ?? "";
$bio = $_POST["bio"] ?? "";
$linkedin_url = $_POST["linkedin_url"] ?? "";
$featured = $_POST["featured"] ?? 0;
$status = $_POST["status"] ?? "published";

if ($full_name === "") {
    echo json_encode(["success" => false, "message" => "Full name is required"]);
    exit;
}

$image = null;

if (isset($_FILES["image"]) && $_FILES["image"]["error"] === 0) {
    $uploadDir = "../uploads/alumni/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $image = "alumni_" . time() . "_" . rand(1000, 9999) . "." . $ext;

    move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $image);
}

$stmt = $conn->prepare("
    INSERT INTO alumni
    (full_name, program, graduation_year, company, position_title, bio, image, linkedin_url, featured, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "ssssssssis",
    $full_name,
    $program,
    $graduation_year,
    $company,
    $position_title,
    $bio,
    $image,
    $linkedin_url,
    $featured,
    $status
);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Alumni created successfully"]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}