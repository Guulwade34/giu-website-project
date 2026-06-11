<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$student_id = trim($data["student_id"] ?? "");
$full_name = trim($data["full_name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$program = trim($data["program"] ?? "");
$status = trim($data["status"] ?? "active");

if ($full_name === "" || $email === "" || $program === "") {
    error("Full name, email and program are required", 400);
}

if ($student_id === "") {
    $year = date("Y");
    $serial = str_pad((string) random_int(1, 99999), 5, "0", STR_PAD_LEFT);
    $student_id = "GIU-" . $year . "-STU-" . $serial;
}

$check = $pdo->prepare("
    SELECT id FROM students
    WHERE LOWER(email) = LOWER(:email)
       OR phone = :phone
       OR student_id = :student_id
    LIMIT 1
");

$check->execute([
    ":email" => $email,
    ":phone" => $phone,
    ":student_id" => $student_id,
]);

if ($check->fetch()) {
    error("Student already exists with same email, phone, or student ID", 409);
}

$stmt = $pdo->prepare("
    INSERT INTO students (
        student_id,
        full_name,
        email,
        phone,
        program,
        status
    ) VALUES (
        :student_id,
        :full_name,
        :email,
        :phone,
        :program,
        :status
    )
");

$stmt->execute([
    ":student_id" => $student_id,
    ":full_name" => $full_name,
    ":email" => $email,
    ":phone" => $phone,
    ":program" => $program,
    ":status" => $status,
]);

success([
    "id" => $pdo->lastInsertId(),
    "student_id" => $student_id
], "Student created successfully");