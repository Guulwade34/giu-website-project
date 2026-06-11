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

function uploadImage($field) {
    if (!isset($_FILES[$field]) || $_FILES[$field]["error"] !== 0) {
        return null;
    }

    $allowed = ["jpg", "jpeg", "png", "webp"];
    $ext = strtolower(pathinfo($_FILES[$field]["name"], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        throw new Exception("Invalid image type");
    }

    $folder = "../uploads/student-life";

    if (!is_dir($folder)) {
        mkdir($folder, 0777, true);
    }

    $filename = uniqid("student_life_") . "." . $ext;
    $target = $folder . "/" . $filename;

    if (!move_uploaded_file($_FILES[$field]["tmp_name"], $target)) {
        throw new Exception("Failed to upload image");
    }

    return $filename;
}

try {
    $title = $_POST["title"] ?? "";
    $category = $_POST["category"] ?? "";
    $description = $_POST["description"] ?? "";
    $content = $_POST["content"] ?? "";
    $objectives = $_POST["objectives"] ?? "";
    $activities = $_POST["activities"] ?? "";
    $benefits = $_POST["benefits"] ?? "";
    $members = $_POST["members"] ?? "";
    $status = $_POST["status"] ?? "active";
    $featured = $_POST["featured"] ?? 0;

    if (!$title) {
        throw new Exception("Title is required");
    }

    if (!$category) {
        throw new Exception("Category is required");
    }

    $image = uploadImage("image");

    $stmt = $pdo->prepare("
        INSERT INTO student_life
        (
          title,
          category,
          description,
          content,
          objectives,
          activities,
          benefits,
          image,
          members,
          status,
          featured
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $title,
        $category,
        $description,
        $content,
        $objectives,
        $activities,
        $benefits,
        $image,
        $members,
        $status,
        $featured
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Student life item created successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}