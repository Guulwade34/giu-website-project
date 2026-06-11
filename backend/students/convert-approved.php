<?php
require_once "../config/cors.php";
require_once "../config/database.php";
require_once "../helpers/response.php";

try {
    $pdo->beginTransaction();

    $stmt = $pdo->query("
        SELECT * FROM applicants 
        WHERE LOWER(status) = 'approved'
    ");

    $applicants = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $converted = 0;
    $skipped = 0;

    foreach ($applicants as $applicant) {
        $check = $pdo->prepare("
            SELECT id FROM students 
            WHERE applicant_id = :applicant_id
            LIMIT 1
        ");
        $check->execute([
            ":applicant_id" => $applicant["id"]
        ]);

        if ($check->fetch()) {
            $skipped++;
            continue;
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
            ":applicant_id" => $applicant["id"],
            ":student_id" => $student_id,
            ":full_name" => $applicant["full_name"] ?? "",
            ":email" => $applicant["email"] ?? "",
            ":phone" => $applicant["phone"] ?? "",
            ":program" => $applicant["program"] ?? "",
        ]);

        $converted++;
    }

    $pdo->commit();

    successResponse("Approved applicants converted successfully", [
        "converted" => $converted,
        "skipped" => $skipped
    ]);

} catch (Exception $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    errorResponse("Failed to convert approved applicants", 500, $e->getMessage());
}