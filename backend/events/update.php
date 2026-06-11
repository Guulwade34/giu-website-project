<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$id = $_POST["id"] ?? null;

if (!$id) {
    error("Event ID is required", 400);
}

$title = trim($_POST["title"] ?? "");
$slug = trim($_POST["slug"] ?? "");
$excerpt = trim($_POST["excerpt"] ?? "");
$description = trim($_POST["description"] ?? "");
$category = trim($_POST["category"] ?? "");
$location = trim($_POST["location"] ?? "");
$event_date = trim($_POST["event_date"] ?? "");
$event_time = trim($_POST["event_time"] ?? "");
$registration_open = (int)($_POST["registration_open"] ?? 0);
$registration_start = trim($_POST["registration_start"] ?? "");
$registration_end = trim($_POST["registration_end"] ?? "");
$featured = (int)($_POST["featured"] ?? 0);
$status = trim($_POST["status"] ?? "published");

if ($title === "") {
    error("Event title is required", 400);
}

if ($slug === "") {
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
}

$current = $pdo->prepare("SELECT image FROM events WHERE id = :id LIMIT 1");
$current->execute([":id" => $id]);
$old = $current->fetch(PDO::FETCH_ASSOC);

if (!$old) {
    error("Event not found", 404);
}

$imageName = $old["image"];

if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "../uploads/events/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $imageName = "event_" . time() . "_" . rand(1000, 9999) . "." . $ext;

    move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
}

$check = $pdo->prepare("
    SELECT id FROM events 
    WHERE slug = :slug AND id != :id
    LIMIT 1
");
$check->execute([
    ":slug" => $slug,
    ":id" => $id,
]);

if ($check->fetch()) {
    error("Another event already uses this slug", 409);
}

$stmt = $pdo->prepare("
    UPDATE events SET
        title = :title,
        slug = :slug,
        excerpt = :excerpt,
        description = :description,
        image = :image,
        category = :category,
        location = :location,
        event_date = :event_date,
        event_time = :event_time,
        registration_open = :registration_open,
        registration_start = :registration_start,
        registration_end = :registration_end,
        featured = :featured,
        status = :status
    WHERE id = :id
");

$stmt->execute([
    ":id" => $id,
    ":title" => $title,
    ":slug" => $slug,
    ":excerpt" => $excerpt,
    ":description" => $description,
    ":image" => $imageName,
    ":category" => $category,
    ":location" => $location,
    ":event_date" => $event_date ?: null,
    ":event_time" => $event_time,
    ":registration_open" => $registration_open,
    ":registration_start" => $registration_start ?: null,
    ":registration_end" => $registration_end ?: null,
    ":featured" => $featured,
    ":status" => $status,
]);

success([], "Event updated successfully");