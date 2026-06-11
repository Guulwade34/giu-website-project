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

function uploadFile($field, $folder, $allowed) {
    if (!isset($_FILES[$field]) || $_FILES[$field]["error"] !== 0) {
        return null;
    }

    $ext = strtolower(pathinfo($_FILES[$field]["name"], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        throw new Exception("Invalid file type: " . $field);
    }

    if (!is_dir($folder)) {
        mkdir($folder, 0777, true);
    }

    $filename = uniqid() . "_" . time() . "." . $ext;
    $target = $folder . "/" . $filename;

    if (!move_uploaded_file($_FILES[$field]["tmp_name"], $target)) {
        throw new Exception("Failed to upload " . $field);
    }

    return $filename;
}

try {
    $id = $_POST["id"] ?? "";

    if (!$id) {
        throw new Exception("Research ID is required");
    }

    $oldStmt = $pdo->prepare("SELECT * FROM research WHERE id = ?");
    $oldStmt->execute([$id]);
    $old = $oldStmt->fetch(PDO::FETCH_ASSOC);

    if (!$old) {
        throw new Exception("Research not found");
    }

    $image = uploadFile("image", "../uploads/research/images", ["jpg", "jpeg", "png", "webp"]);
    $pdf = uploadFile("pdf_file", "../uploads/research/pdfs", ["pdf"]);

    $finalImage = $image ?: $old["image"];
    $finalPdf = $pdf ?: $old["pdf_file"];

    $stmt = $pdo->prepare("
        UPDATE research SET
            title = ?,
            slug = ?,
            description = ?,
            content = ?,
            author = ?,
            image = ?,
            published_date = ?,
            category = ?,
            pdf_file = ?,
            featured = ?,
            status = ?,
            department = ?,
            keywords = ?
        WHERE id = ?
    ");

    $stmt->execute([
        $_POST["title"] ?? "",
        $_POST["slug"] ?? "",
        $_POST["description"] ?? "",
        $_POST["content"] ?? "",
        $_POST["author"] ?? "",
        $finalImage,
        $_POST["published_date"] ?: null,
        $_POST["category"] ?? "",
        $finalPdf,
        $_POST["featured"] ?? 0,
        $_POST["status"] ?? "published",
        $_POST["department"] ?? "",
        $_POST["keywords"] ?? "",
        $id
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Research updated successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}