<?php
require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$id = $_POST["id"] ?? null;

if (!$id) {
    error("Staff ID is required", 400);
}

$old_image = $_POST["old_image"] ?? "";
$image = $old_image;

if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "../uploads/staff/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = strtolower(pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION));
    $allowed = ["jpg", "jpeg", "png", "webp"];

    if (!in_array($ext, $allowed)) {
        error("Invalid image type. Use JPG, PNG, or WEBP.", 400);
    }

    $image = "staff_" . time() . "_" . rand(1000, 9999) . "." . $ext;

    move_uploaded_file(
        $_FILES["image"]["tmp_name"],
        $uploadDir . $image
    );
}

$stmt = $pdo->prepare("
    UPDATE staff SET
        full_name = :full_name,
        position = :position,
        department = :department,
        email = :email,
        phone = :phone,
        bio = :bio,
        qualification = :qualification,
        image = :image,
        facebook = :facebook,
        linkedin = :linkedin,
        twitter = :twitter,
        status = :status
    WHERE id = :id
");

$stmt->execute([
    ":id" => $id,
    ":full_name" => $_POST["full_name"] ?? "",
    ":position" => $_POST["position"] ?? "",
    ":department" => $_POST["department"] ?? "",
    ":email" => $_POST["email"] ?? "",
    ":phone" => $_POST["phone"] ?? "",
    ":bio" => $_POST["bio"] ?? "",
    ":qualification" => $_POST["qualification"] ?? "",
    ":image" => $image,
    ":facebook" => $_POST["facebook"] ?? "",
    ":linkedin" => $_POST["linkedin"] ?? "",
    ":twitter" => $_POST["twitter"] ?? "",
    ":status" => $_POST["status"] ?? "active"
]);

success([
    "image" => $image
], "Staff updated successfully");