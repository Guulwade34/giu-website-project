<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") exit;

ini_set("display_errors", 0);
error_reporting(E_ALL);

try {
    require_once "../config/database.php";

    $sql = "UPDATE home_settings SET
      hero_badge = :hero_badge,
      hero_title = :hero_title,
      hero_text = :hero_text,
      hero_primary_button = :hero_primary_button,
      hero_primary_link = :hero_primary_link,
      hero_secondary_button = :hero_secondary_button,
      hero_secondary_link = :hero_secondary_link,

      students_count = :students_count,
      programs_count = :programs_count,
      lecturers_count = :lecturers_count,
      faculties_count = :faculties_count,

      faculties_title = :faculties_title,
      faculties_subtitle = :faculties_subtitle,

      faculty_1_title = :faculty_1_title,
      faculty_1_desc = :faculty_1_desc,
      faculty_2_title = :faculty_2_title,
      faculty_2_desc = :faculty_2_desc,
      faculty_3_title = :faculty_3_title,
      faculty_3_desc = :faculty_3_desc,

      cta_title = :cta_title,
      cta_text = :cta_text,
      cta_button = :cta_button,
      cta_link = :cta_link
      WHERE id = 1";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
      ":hero_badge" => $_POST["hero_badge"] ?? "",
      ":hero_title" => $_POST["hero_title"] ?? "",
      ":hero_text" => $_POST["hero_text"] ?? "",
      ":hero_primary_button" => $_POST["hero_primary_button"] ?? "Apply Now",
      ":hero_primary_link" => $_POST["hero_primary_link"] ?? "/admissions",
      ":hero_secondary_button" => $_POST["hero_secondary_button"] ?? "Explore Programs",
      ":hero_secondary_link" => $_POST["hero_secondary_link"] ?? "/academics",

      ":students_count" => (int)($_POST["students_count"] ?? 0),
      ":programs_count" => (int)($_POST["programs_count"] ?? 0),
      ":lecturers_count" => (int)($_POST["lecturers_count"] ?? 0),
      ":faculties_count" => (int)($_POST["faculties_count"] ?? 0),

      ":faculties_title" => $_POST["faculties_title"] ?? "",
      ":faculties_subtitle" => $_POST["faculties_subtitle"] ?? "",

      ":faculty_1_title" => $_POST["faculty_1_title"] ?? "",
      ":faculty_1_desc" => $_POST["faculty_1_desc"] ?? "",
      ":faculty_2_title" => $_POST["faculty_2_title"] ?? "",
      ":faculty_2_desc" => $_POST["faculty_2_desc"] ?? "",
      ":faculty_3_title" => $_POST["faculty_3_title"] ?? "",
      ":faculty_3_desc" => $_POST["faculty_3_desc"] ?? "",

      ":cta_title" => $_POST["cta_title"] ?? "",
      ":cta_text" => $_POST["cta_text"] ?? "",
      ":cta_button" => $_POST["cta_button"] ?? "Apply Now",
      ":cta_link" => $_POST["cta_link"] ?? "/admissions",
    ]);

    echo json_encode([
      "success" => true,
      "message" => "Home page settings updated successfully"
    ]);
} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
      "success" => false,
      "message" => $e->getMessage()
    ]);
}