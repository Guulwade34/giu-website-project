<?php

require_once "../includes/cors.php";
//require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {

    $name = trim($_POST["name"] ?? "");
    $icon = trim($_POST["icon"] ?? "GraduationCap");
    $description = trim($_POST["description"] ?? "");
    $vision = trim($_POST["vision"] ?? "");
    $mission = trim($_POST["mission"] ?? "");
    $core_values = trim($_POST["core_values"] ?? "");
    $career_opportunities = trim($_POST["career_opportunities"] ?? "");
    $status = trim($_POST["status"] ?? "active");
    $sort_order = trim($_POST["sort_order"] ?? "0");

    if (!$name) {
        error("Faculty name is required");
    }

    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9]+/', '-', $name), '-'));

    $imageName = "";

    if (isset($_FILES["image"]) && $_FILES["image"]["error"] === 0) {

        $uploadDir = "../uploads/faculties/";

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $extension = strtolower(pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION));

        $imageName =
            "faculty_" .
            time() .
            "_" .
            rand(1000, 9999) .
            "." .
            $extension;

        $targetPath = $uploadDir . $imageName;

        if (!move_uploaded_file($_FILES["image"]["tmp_name"], $targetPath)) {
            error("Failed to upload image");
        }
    }

    $stmt = $pdo->prepare("
        INSERT INTO faculties (
            name,
            slug,
            icon,
            description,
            vision,
            mission,
            core_values,
            career_opportunities,
            image,
            status,
            sort_order
        )
        VALUES (
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            ?
        )
    ");

    $stmt->execute([
        $name,
        $slug,
        $icon,
        $description,
        $vision,
        $mission,
        $core_values,
        $career_opportunities,
        $imageName,
        $status,
        $sort_order
    ]);

    success([
        "image" => $imageName
    ], "Faculty created successfully");

} catch (PDOException $e) {

    error($e->getMessage(), 500);

}