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
    $id = $_POST["id"] ?? "";

    if (!$id) {
        throw new Exception("ID is required");
    }

    $oldStmt = $pdo->prepare("SELECT * FROM student_life WHERE id = ?");
    $oldStmt->execute([$id]);
    $old = $oldStmt->fetch(PDO::FETCH_ASSOC);

    if (!$old) {
        throw new Exception("Student life item not found");
    }

    $newImage = uploadImage("image");
    $finalImage = $newImage ?: $old["image"];

    $stmt = $pdo->prepare("
        UPDATE student_life SET
            title = ?,
            category = ?,
            description = ?,
            content = ?,
            objectives = ?,
            activities = ?,
            benefits = ?,
            image = ?,
            members = ?,
            status = ?,
            featured = ?
        WHERE id = ?
    ");

    $stmt->execute([
        $_POST["title"] ?? "",
        $_POST["category"] ?? "",
        $_POST["description"] ?? "",
        $_POST["content"] ?? "",
        $_POST["objectives"] ?? "",
        $_POST["activities"] ?? "",
        $_POST["benefits"] ?? "",
        $finalImage,
        $_POST["members"] ?? "",
        $_POST["status"] ?? "active",
        $_POST["featured"] ?? 0,
        $id
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Student life item updated successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}