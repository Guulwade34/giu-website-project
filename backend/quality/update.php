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
    $id = $_POST["id"] ?? "";

    if (!$id) {
        throw new Exception("ID is required");
    }

    $oldStmt = $pdo->prepare("SELECT * FROM quality_documents WHERE id = ?");
    $oldStmt->execute([$id]);
    $old = $oldStmt->fetch(PDO::FETCH_ASSOC);

    if (!$old) {
        throw new Exception("Quality document not found");
    }

    $newFile = uploadFile("file");
    $finalFile = $newFile ?: $old["file"];

    $stmt = $pdo->prepare("
        UPDATE quality_documents SET
            title = ?,
            category = ?,
            description = ?,
            file = ?,
            status = ?,
            featured = ?
        WHERE id = ?
    ");

    $stmt->execute([
        $_POST["title"] ?? "",
        $_POST["category"] ?? "",
        $_POST["description"] ?? "",
        $finalFile,
        $_POST["status"] ?? "active",
        $_POST["featured"] ?? 0,
        $id
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Quality document updated successfully"
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}