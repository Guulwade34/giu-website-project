<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);
    exit;
}

$id = $_GET["id"] ?? "";

if ($id === "") {
    echo json_encode([
        "success" => false,
        "message" => "Event ID is required"
    ]);
    exit;
}

$id = $conn->real_escape_string($id);

$sql = "
    SELECT *
    FROM events
    WHERE id = '$id'
       OR slug = '$id'
    LIMIT 1
";

$result = $conn->query($sql);

if (!$result || $result->num_rows === 0) {
    echo json_encode([
        "success" => false,
        "message" => "Event not found"
    ]);
    exit;
}

echo json_encode([
    "success" => true,
    "data" => $result->fetch_assoc()
]);