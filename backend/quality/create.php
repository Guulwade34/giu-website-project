<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "../config/database.php";

function uploadFile($field) {
    if (!isset($_FILES[$field]) || $_FILES[$field]["error"] !== 0) {
        return null;
    }

    $allowed = ["pdf", "doc", "docx"];
    $ext = strtolower(pathinfo($_FILES[$field]["name"], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        throw new Exception("Only PDF, DOC, DOCX files are allowed");
    }

    $folder = "../uploads/quality";

    if (!is_dir($folder)) {
        mkdir($folder, 0777, true);
    }

    $filename = uniqid("quality_") . "." . $ext;
    $target = $folder . "/" . $filename;

    if (!move_uploaded_file($_FILES[$field]["tmp_name"], $target)) {
        throw new Exception("Failed to upload file");
    }

    return $filename;
}

try {
    $title = $_POST["title"] ?? "";
    $category = $_POST["category"] ?? "";
    $description = $_POST["description"] ?? "";
    $status = $_POST["status"] ?? "active";
    $featured = $_POST["featured"] ?? 0;

    if (!$title) throw new Exception("Title is required");
    if (!$category) throw new Exception("Category is required");

    $file = uploadFile("file");

    $stmt = $pdo->prepare("
        INSERT INTO quality_documents
        (title, category, description, file, status, featured)
        VALUES (?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $title,
        $category,
        $description,
        $file,
        $status,
        $featured
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Quality document created successfully"
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}