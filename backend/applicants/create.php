<?php

require_once "../includes/cors.php";
require_once "../config/database.php";
require_once "../includes/response.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    error("Invalid request method");
}

$full_name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$program = trim($_POST['program'] ?? '');
$message = trim($_POST['message'] ?? '');

if (
    empty($full_name) ||
    empty($email) ||
    empty($phone) ||
    empty($program)
) {
    error("All required fields must be filled");
}

$application_id =
    "GIU-" .
    date("Y") .
    "-" .
    strtoupper(substr(md5(uniqid()), 0, 6));

$documentName = null;

if (isset($_FILES['document']) && $_FILES['document']['error'] === 0) {

    $uploadDir = "../uploads/applicants/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $extension = pathinfo(
        $_FILES['document']['name'],
        PATHINFO_EXTENSION
    );

    $documentName =
        time() .
        "_" .
        uniqid() .
        "." .
        $extension;

    move_uploaded_file(
        $_FILES['document']['tmp_name'],
        $uploadDir . $documentName
    );
}

$stmt = $pdo->prepare("
    INSERT INTO applicants (
        application_id,
        full_name,
        email,
        phone,
        program,
        message,
        document
    )
    VALUES (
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
    $application_id,
    $full_name,
    $email,
    $phone,
    $program,
    $message,
    $documentName
]);

success([
    "application_id" => $application_id
], "Application submitted successfully");