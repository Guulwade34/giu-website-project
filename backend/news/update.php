<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$id = $_POST["id"] ?? null;

if (!$id) {
    error("News ID is required", 400);
}

$title = trim($_POST["title"] ?? "");
$slug = trim($_POST["slug"] ?? "");
$excerpt = trim($_POST["excerpt"] ?? "");
$content = trim($_POST["content"] ?? "");
$category = trim($_POST["category"] ?? "");
$author = trim($_POST["author"] ?? "");
$featured = (int)($_POST["featured"] ?? 0);
$status = trim($_POST["status"] ?? "published");

if ($title === "") {
    error("Title is required", 400);
}

if ($slug === "") {
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
}

$current = $pdo->prepare("SELECT image FROM news WHERE id = :id LIMIT 1");
$current->execute([":id" => $id]);
$old = $current->fetch(PDO::FETCH_ASSOC);

if (!$old) {
    error("News not found", 404);
}

$imageName = $old["image"];

if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "../uploads/news/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $imageName = "news_" . time() . "_" . rand(1000, 9999) . "." . $ext;

    move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
}

$check = $pdo->prepare("
    SELECT id FROM news 
    WHERE slug = :slug AND id != :id
    LIMIT 1
");
$check->execute([
    ":slug" => $slug,
    ":id" => $id,
]);

if ($check->fetch()) {
    error("Another news already uses this slug", 409);
}

$stmt = $pdo->prepare("
    UPDATE news SET
        title = :title,
        slug = :slug,
        excerpt = :excerpt,
        content = :content,
        image = :image,
        category = :category,
        author = :author,
        featured = :featured,
        status = :status
    WHERE id = :id
");

$stmt->execute([
    ":id" => $id,
    ":title" => $title,
    ":slug" => $slug,
    ":excerpt" => $excerpt,
    ":content" => $content,
    ":image" => $imageName,
    ":category" => $category,
    ":author" => $author,
    ":featured" => $featured,
    ":status" => $status,
]);

success([], "News updated successfully");