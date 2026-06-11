<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

$id = $_POST["id"] ?? "";

$get = $conn->query("
    SELECT image
    FROM gallery
    WHERE id='$id'
");

$item = $get->fetch_assoc();

if (!empty($item["image"])) {

    $path = "../uploads/gallery/" . $item["image"];

    if (file_exists($path)) {
        unlink($path);
    }
}

$stmt = $conn->prepare("
    DELETE FROM gallery
    WHERE id=?
");

$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Gallery deleted successfully"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => $conn->error
    ]);
}