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

function uploadCV($field) {
    if (!isset($_FILES[$field]) || $_FILES[$field]["error"] !== 0) {
        return null;
    }

    $allowed = ["pdf", "doc", "docx"];
    $ext = strtolower(pathinfo($_FILES[$field]["name"], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        throw new Exception("Only PDF, DOC, DOCX files are allowed");
    }

    $folder = "../uploads/career-cvs";

    if (!is_dir($folder)) {
        mkdir($folder, 0777, true);
    }

    $filename = uniqid("cv_") . "." . $ext;
    $target = $folder . "/" . $filename;

    if (!move_uploaded_file($_FILES[$field]["tmp_name"], $target)) {
        throw new Exception("Failed to upload CV");
    }

    return $filename;
}

try {
    $full_name = $_POST["full_name"] ?? "";
    $email = $_POST["email"] ?? "";

    if (!$full_name) throw new Exception("Full name is required");
    if (!$email) throw new Exception("Email is required");

    $cvFile = uploadCV("cv_file");

    $stmt = $pdo->prepare("
        INSERT INTO career_applications
        (service_id, full_name, email, phone, faculty, program, cv_file, cover_letter, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    ");

    $stmt->execute([
        $_POST["service_id"] ?? null,
        $full_name,
        $email,
        $_POST["phone"] ?? "",
        $_POST["faculty"] ?? "",
        $_POST["program"] ?? "",
        $cvFile,
        $_POST["cover_letter"] ?? ""
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Application submitted successfully"
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}