<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "giu_website");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Database connection failed"]);
    exit;
}

$status = $_GET["status"] ?? "";

$sql = $status !== ""
    ? "SELECT * FROM alumni WHERE status='" . $conn->real_escape_string($status) . "' ORDER BY id DESC"
    : "SELECT * FROM alumni ORDER BY id DESC";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode(["success" => true, "data" => $data]);