<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;

if (!$id) {
    error("Student ID is required", 400);
}

$student_id = trim($data["student_id"] ?? "");
$full_name = trim($data["full_name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$program = trim($data["program"] ?? "");
$status = trim($data["status"] ?? "active");

if ($full_name === "" || $email === "" || $program === "") {
    error("Full name, email and program are required", 400);
}

$check = $pdo->prepare("
    SELECT id FROM students
    WHERE id != :id
    AND (
        LOWER(email) = LOWER(:email)
        OR phone = :phone
        OR student_id = :student_id
    )
    LIMIT 1
");

$check->execute([
    ":id" => $id,
    ":email" => $email,
    ":phone" => $phone,
    ":student_id" => $student_id,
]);

if ($check->fetch()) {
    error("Another student already exists with same email, phone, or student ID", 409);
}

$stmt = $pdo->prepare("
    UPDATE students SET
        student_id = :student_id,
        full_name = :full_name,
        email = :email,
        phone = :phone,
        program = :program,
        status = :status
    WHERE id = :id
");

$stmt->execute([
    ":id" => $id,
    ":student_id" => $student_id,
    ":full_name" => $full_name,
    ":email" => $email,
    ":phone" => $phone,
    ":program" => $program,
    ":status" => $status,
]);

success([], "Student updated successfully");