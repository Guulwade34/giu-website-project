<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

$id = $_POST["id"] ?? "";

$title = $_POST["title"] ?? "";
$category = $_POST["category"] ?? "Campus";
$media_type = $_POST["media_type"] ?? "image";
$youtube_url = $_POST["youtube_url"] ?? "";
$description = $_POST["description"] ?? "";
$featured = $_POST["featured"] ?? 0;
$status = $_POST["status"] ?? "published";

$get = $conn->query("
    SELECT image
    FROM gallery
    WHERE id='$id'
");

$old = $get->fetch_assoc();

$image = $old["image"] ?? null;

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
    UPDATE gallery
    SET
        title=?,
        category=?,
        media_type=?,
        image=?,
        youtube_url=?,
        description=?,
        featured=?,
        status=?
    WHERE id=?
");

$stmt->bind_param(
    "ssssssisi",
    $title,
    $category,
    $media_type,
    $image,
    $youtube_url,
    $description,
    $featured,
    $status,
    $id
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Gallery updated successfully"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}