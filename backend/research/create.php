<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") exit;

require_once "../config/database.php";

function uploadFile($field, $folder, $allowed) {
    if (!isset($_FILES[$field]) || $_FILES[$field]["error"] !== 0) {
        return null;
    }

    $ext = strtolower(pathinfo($_FILES[$field]["name"], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        throw new Exception("Invalid file type for " . $field);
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
    $title = $_POST["title"] ?? "";
    $slug = $_POST["slug"] ?? "";
    $description = $_POST["description"] ?? "";
    $content = $_POST["content"] ?? "";
    $author = $_POST["author"] ?? "";
    $category = $_POST["category"] ?? "";
    $department = $_POST["department"] ?? "";
    $keywords = $_POST["keywords"] ?? "";
    $published_date = $_POST["published_date"] ?? null;
    $featured = $_POST["featured"] ?? 0;
    $status = $_POST["status"] ?? "published";

    if (!$title) {
        throw new Exception("Research title is required");
    }

    if (!$slug) {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title)));
    }

    $image = uploadFile("image", "../uploads/research/images", ["jpg", "jpeg", "png", "webp"]);
    $pdf_file = uploadFile("pdf_file", "../uploads/research/pdfs", ["pdf"]);

   $stmt = $pdo->prepare("
        INSERT INTO research 
        (title, slug, description, content, author, image, published_date, category, pdf_file, featured, status, department, keywords)
        VALUES 
        (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->execute([
        $title,
        $slug,
        $description,
        $content,
        $author,
        $image,
        $published_date ?: null,
        $category,
        $pdf_file,
        $featured,
        $status,
        $department,
        $keywords
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Research created successfully"
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}