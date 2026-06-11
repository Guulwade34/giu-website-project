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

$data = json_decode(file_get_contents("php://input"), true);
$id = $data["id"] ?? "";

$get = $conn->query("SELECT image FROM alumni WHERE id='" . $conn->real_escape_string($id) . "'");

if ($get && $get->num_rows > 0) {
    $row = $get->fetch_assoc();

    if (!empty($row["image"])) {
        $path = "../uploads/alumni/" . $row["image"];

        if (file_exists($path)) {
            unlink($path);
        }
    }
}

$conn->query("DELETE FROM alumni WHERE id='" . $conn->real_escape_string($id) . "'");

echo json_encode(["success" => true, "message" => "Alumni deleted successfully"]);