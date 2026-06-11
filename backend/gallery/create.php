<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

$title = $_POST["title"] ?? "";
$category = $_POST["category"] ?? "Campus";
$media_type = $_POST["media_type"] ?? "image";
$youtube_url = $_POST["youtube_url"] ?? "";
$description = $_POST["description"] ?? "";
$featured = $_POST["featured"] ?? 0;
$status = $_POST["status"] ?? "published";

$image = null;

if (
    isset($_FILES["image"]) &&
    $_FILES["image"]["error"] === 0
) {
    $uploadDir = "../uploads/gallery/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = strtolower(
        pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION)
    );

    $image = "gallery_" . time() . "_" . rand(1000,9999) . "." . $ext;

    move_uploaded_file(
        $_FILES["image"]["tmp_name"],
        $uploadDir . $image
    );
}

$stmt = $conn->prepare("
    INSERT INTO gallery (
        title,
        category,
        media_type,
        image,
        youtube_url,
        description,
        featured,
        status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "ssssssis",
    $title,
    $category,
    $media_type,
    $image,
    $youtube_url,
    $description,
    $featured,
    $status
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Gallery created successfully"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}