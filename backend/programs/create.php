<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {
    $title_en = trim($_POST["title_en"] ?? "");
    $title_so = trim($_POST["title_so"] ?? "");
    $title_ar = trim($_POST["title_ar"] ?? "");

    $faculty_en = trim($_POST["faculty_en"] ?? "");
    $faculty_so = trim($_POST["faculty_so"] ?? "");
    $faculty_ar = trim($_POST["faculty_ar"] ?? "");

    $description_en = trim($_POST["description_en"] ?? "");
    $description_so = trim($_POST["description_so"] ?? "");
    $description_ar = trim($_POST["description_ar"] ?? "");

    $duration_en = trim($_POST["duration_en"] ?? "");
    $duration_so = trim($_POST["duration_so"] ?? "");
    $duration_ar = trim($_POST["duration_ar"] ?? "");

    $fee_en = trim($_POST["fee_en"] ?? "");
    $fee_so = trim($_POST["fee_so"] ?? "");
    $fee_ar = trim($_POST["fee_ar"] ?? "");

    $status = trim($_POST["status"] ?? "active");

    if (!$title_en) {
        error("English title is required");
    }

    $slug = strtolower(preg_replace('/[^A-Za-z0-9-]+/', '-', $title_en));

    $imageName = null;

    if (isset($_FILES["image"]) && $_FILES["image"]["error"] === 0) {
        $uploadDir = "../uploads/programs/";

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $extension = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
        $imageName = time() . "_" . uniqid() . "." . $extension;

        move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
    }

    $stmt = $pdo->prepare("
        INSERT INTO programs (
            title, slug, faculty, duration, description,
            title_en, title_so, title_ar,
            faculty_en, faculty_so, faculty_ar,
            description_en, description_so, description_ar,
            duration_en, duration_so, duration_ar,
            fee_en, fee_so, fee_ar,
            image, status
        )
        VALUES (
            ?, ?, ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?
        )
    ");

    $stmt->execute([
        $title_en, $slug, $faculty_en, $duration_en, $description_en,
        $title_en, $title_so, $title_ar,
        $faculty_en, $faculty_so, $faculty_ar,
        $description_en, $description_so, $description_ar,
        $duration_en, $duration_so, $duration_ar,
        $fee_en, $fee_so, $fee_ar,
        $imageName, $status
    ]);

    success([], "Program created successfully");

} catch (PDOException $e) {
    error($e->getMessage(), 500);
}