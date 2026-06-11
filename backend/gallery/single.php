<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

$id = $_GET["id"] ?? 0;

$stmt = $conn->prepare("
    SELECT *
    FROM gallery
    WHERE id=?
    LIMIT 1
");

$stmt->bind_param("i", $id);

$stmt->execute();

$result = $stmt->get_result();

$item = $result->fetch_assoc();

echo json_encode([
    "success" => true,
    "data" => $item
]);