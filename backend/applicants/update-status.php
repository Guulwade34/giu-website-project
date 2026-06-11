<?php

require_once "../includes/cors.php";
require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"] ?? null;
$status = $data["status"] ?? null;

if (!$id || !$status) {
    error("Applicant ID and status required");
}

$allowed = [
    "pending",
    "reviewing",
    "approved",
    "rejected",
    "interview",
    "enrolled"
];

if (!in_array($status, $allowed)) {
    error("Invalid status");
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare("
        SELECT *
        FROM applicants
        WHERE id = ?
        LIMIT 1
    ");
    $stmt->execute([$id]);
    $applicant = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$applicant) {
        error("Applicant not found");
    }

    $stmt = $pdo->prepare("
        UPDATE applicants
        SET status = ?
        WHERE id = ?
    ");
    $stmt->execute([$status, $id]);

    if ($status === "approved") {
        $check = $pdo->prepare("
            SELECT id
            FROM students
            WHERE applicant_id = ?
            LIMIT 1
        ");
        $check->execute([$id]);

        if (!$check->fetch()) {
            $student_id =
                "GIU-" .
                date("Y") .
                "-STU-" .
                str_pad($id, 5, "0", STR_PAD_LEFT);

            $insert = $pdo->prepare("
                INSERT INTO students (
                    student_id,
                    applicant_id,
                    full_name,
                    email,
                    phone,
                    program,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?, 'active')
            ");

            $insert->execute([
                $student_id,
                $id,
                $applicant["full_name"],
                $applicant["email"],
                $applicant["phone"],
                $applicant["program"]
            ]);

            $pdo->prepare("
                UPDATE applicants
                SET status = 'enrolled'
                WHERE id = ?
            ")->execute([$id]);

            $pdo->commit();

            success([
                "student_id" => $student_id
            ], "Applicant approved and converted to student");
        }
    }

    $pdo->commit();

    success([], "Status updated successfully");

} catch (PDOException $e) {
    $pdo->rollBack();
    error($e->getMessage(), 500);
}