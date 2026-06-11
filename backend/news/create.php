<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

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

$imageName = null;

if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "../uploads/news/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $imageName = "news_" . time() . "_" . rand(1000, 9999) . "." . $ext;

    move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
}

$check = $pdo->prepare("SELECT id FROM news WHERE slug = :slug LIMIT 1");
$check->execute([":slug" => $slug]);

if ($check->fetch()) {
    error("News slug already exists", 409);
}

$stmt = $pdo->prepare("
    INSERT INTO news (
        title, slug, excerpt, content, image, category, author, featured, status
    ) VALUES (
        :title, :slug, :excerpt, :content, :image, :category, :author, :featured, :status
    )
");

$stmt->execute([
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

success(["id" => $pdo->lastInsertId()], "News created successfully");