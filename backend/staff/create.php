<?php
require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$stmt = $pdo->prepare("
    INSERT INTO staff (
        full_name, position, department, email, phone, bio,
        qualification, image, facebook, linkedin, twitter, status
    ) VALUES (
        :full_name, :position, :department, :email, :phone, :bio,
        :qualification, :image, :facebook, :linkedin, :twitter, :status
    )
");

$stmt->execute([
    ":full_name" => $data["full_name"] ?? "",
    ":position" => $data["position"] ?? "",
    ":department" => $data["department"] ?? "",
    ":email" => $data["email"] ?? "",
    ":phone" => $data["phone"] ?? "",
    ":bio" => $data["bio"] ?? "",
    ":qualification" => $data["qualification"] ?? "",
    ":image" => $data["image"] ?? "",
    ":facebook" => $data["facebook"] ?? "",
    ":linkedin" => $data["linkedin"] ?? "",
    ":twitter" => $data["twitter"] ?? "",
    ":status" => $data["status"] ?? "active"
]);

success(["id" => $pdo->lastInsertId()], "Staff created successfully");