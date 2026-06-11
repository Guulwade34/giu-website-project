<?php

require_once "../includes/cors.php";
//require_once "../includes/auth.php";
require_once "../config/database.php";
require_once "../includes/response.php";

try {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = $data["id"] ?? $_POST["id"] ?? null;

    if (!$id) {
        error("Faculty ID is required", 400);
    }

    $stmt = $pdo->prepare("DELETE FROM faculties WHERE id = :id");
    $stmt->execute([":id" => $id]);

    success([], "Faculty deleted successfully");

} catch (PDOException $e) {
    error($e->getMessage(), 500);
}