<?php
require_once "../config/cors.php";
require_once "../config/database.php";
require_once "../helpers/response.php";

$data = json_decode(file_get_contents("php://input"), true);
$applicant_id = $data["id"] ?? $data["applicant_id"] ?? null;

if (!$applicant_id) {
    errorResponse("Applicant ID is required", 400);
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare("SELECT * FROM applicants WHERE id = :id LIMIT 1");
    $stmt->execute([":id" => $applicant_id]);
    $applicant = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$applicant) {
        $pdo->rollBack();
        errorResponse("Applicant not found", 404);
    }

    if (strtolower($applicant["status"] ?? "") === "converted") {
        $pdo->rollBack();
        errorResponse("This applicant is already converted to student", 409);
    }

    $checkApplicant = $pdo->prepare("
        SELECT id FROM students 
        WHERE applicant_id = :applicant_id 
        LIMIT 1
    ");
    $checkApplicant->execute([":applicant_id" => $applicant_id]);

    if ($checkApplicant->fetch()) {
        $update = $pdo->prepare("
            UPDATE applicants 
            SET status = 'converted' 
            WHERE id = :id
        ");
        $update->execute([":id" => $applicant_id]);

        $pdo->commit();
        errorResponse("This applicant already exists in students list", 409);
    }

    $checkDuplicate = $pdo->prepare("
        SELECT id FROM students 
        WHERE LOWER(email) = LOWER(:email)
          AND phone = :phone
          AND LOWER(program) = LOWER(:program)
        LIMIT 1
    ");
    $checkDuplicate->execute([
        ":email" => $applicant["email"] ?? "",
        ":phone" => $applicant["phone"] ?? "",
        ":program" => $applicant["program"] ?? "",
    ]);

    if ($checkDuplicate->fetch()) {
        $update = $pdo->prepare("
            UPDATE applicants 
            SET status = 'converted' 
            WHERE id = :id
        ");
        $update->execute([":id" => $applicant_id]);

        $pdo->commit();
        errorResponse("Student with same email, phone and program already exists", 409);
    }

    $year = date("Y");
    $serial = str_pad((string) random_int(1, 99999), 5, "0", STR_PAD_LEFT);
    $student_id = "GIU-" . $year . "-STU-" . $serial;

    $insert = $pdo->prepare("
        INSERT INTO students (
            applicant_id,
            student_id,
            full_name,
            email,
            phone,
            program,
            status
        ) VALUES (
            :applicant_id,
            :student_id,
            :full_name,
            :email,
            :phone,
            :program,
            'active'
        )
    ");

    $insert->execute([
        ":applicant_id" => $applicant_id,
        ":student_id" => $student_id,
        ":full_name" => $applicant["full_name"] ?? "",
        ":email" => $applicant["email"] ?? "",
        ":phone" => $applicant["phone"] ?? "",
        ":program" => $applicant["program"] ?? "",
    ]);

    $update = $pdo->prepare("
        UPDATE applicants 
        SET status = 'converted' 
        WHERE id = :id
    ");
    $update->execute([":id" => $applicant_id]);

    $pdo->commit();

    successResponse("Applicant converted to student successfully", [
        "student_id" => $student_id
    ]);

} catch (Exception $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    errorResponse("Failed to approve applicant", 500, $e->getMessage());
}