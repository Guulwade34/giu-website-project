<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

ini_set("display_errors", 0);
error_reporting(E_ALL);

try {
    require_once "../config/database.php";

    if (!isset($pdo)) {
        throw new Exception("PDO connection variable \$pdo not found");
    }

    $checkTable = $pdo->query("SHOW TABLES LIKE 'settings'");

    if ($checkTable->rowCount() === 0) {
        throw new Exception("settings table does not exist");
    }

    $oldLogo = $_POST["old_logo"] ?? "";

    if (!empty($_FILES["logo"]["name"])) {
        $uploadDir = "../uploads/settings/";

        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $ext = strtolower(pathinfo($_FILES["logo"]["name"], PATHINFO_EXTENSION));
        $allowed = ["jpg", "jpeg", "png", "webp", "gif", "svg"];

        if (!in_array($ext, $allowed)) {
            throw new Exception("Invalid logo file type");
        }

        $logoName = "logo_" . time() . "." . $ext;
        $targetPath = $uploadDir . $logoName;

        if (!move_uploaded_file($_FILES["logo"]["tmp_name"], $targetPath)) {
            throw new Exception("Failed to upload logo");
        }
    } else {
        $logoName = $oldLogo;

        if (!$logoName) {
            $logoQuery = $pdo->prepare("SELECT logo FROM settings WHERE id = 1 LIMIT 1");
            $logoQuery->execute();
            $old = $logoQuery->fetch(PDO::FETCH_ASSOC);
            $logoName = $old["logo"] ?? "";
        }
    }

    $sql = "
        UPDATE settings SET
            site_name = :site_name,
            tagline = :tagline,
            logo = :logo,
            email = :email,
            admissions_email = :admissions_email,
            support_email = :support_email,
            phone = :phone,
            whatsapp = :whatsapp,
            address = :address,
            office_hours = :office_hours,
            map_url = :map_url,
            facebook = :facebook,
            twitter = :twitter,
            linkedin = :linkedin,
            instagram = :instagram,
            youtube = :youtube,
            seo_title = :seo_title,
            seo_description = :seo_description,
            footer_text = :footer_text,
            apply_link = :apply_link,
            maintenance_mode = :maintenance_mode,
            maintenance_title = :maintenance_title,
            maintenance_message = :maintenance_message,
            maintenance_countdown = :maintenance_countdown,
            admissions_open = :admissions_open,
            application_fee = :application_fee,
            intake_year = :intake_year,
            admission_deadline = :admission_deadline,
            auto_student_id = :auto_student_id,
            student_id_prefix = :student_id_prefix,
            theme_mode = :theme_mode,
            primary_color = :primary_color,
            secondary_color = :secondary_color,
            announcement_enabled = :announcement_enabled,
            announcement_text = :announcement_text,
            smtp_host = :smtp_host,
            smtp_port = :smtp_port,
            smtp_username = :smtp_username,
            smtp_password = :smtp_password,
            analytics_enabled = :analytics_enabled,
            backup_frequency = :backup_frequency
        WHERE id = 1
    ";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ":site_name" => $_POST["site_name"] ?? "",
        ":tagline" => $_POST["tagline"] ?? "",
        ":logo" => $logoName,
        ":email" => $_POST["email"] ?? "",
        ":admissions_email" => $_POST["admissions_email"] ?? "",
        ":support_email" => $_POST["support_email"] ?? "",
        ":phone" => $_POST["phone"] ?? "",
        ":whatsapp" => $_POST["whatsapp"] ?? "",
        ":address" => $_POST["address"] ?? "",
        ":office_hours" => $_POST["office_hours"] ?? "",
        ":map_url" => $_POST["map_url"] ?? "",
        ":facebook" => $_POST["facebook"] ?? "",
        ":twitter" => $_POST["twitter"] ?? "",
        ":linkedin" => $_POST["linkedin"] ?? "",
        ":instagram" => $_POST["instagram"] ?? "",
        ":youtube" => $_POST["youtube"] ?? "",
        ":seo_title" => $_POST["seo_title"] ?? "",
        ":seo_description" => $_POST["seo_description"] ?? "",
        ":footer_text" => $_POST["footer_text"] ?? "",
        ":apply_link" => $_POST["apply_link"] ?? "/admissions",
        ":maintenance_mode" => (int)($_POST["maintenance_mode"] ?? 0),
        ":maintenance_title" => $_POST["maintenance_title"] ?? "",
        ":maintenance_message" => $_POST["maintenance_message"] ?? "",
        ":maintenance_countdown" => !empty($_POST["maintenance_countdown"]) ? $_POST["maintenance_countdown"] : null,
        ":admissions_open" => (int)($_POST["admissions_open"] ?? 1),
        ":application_fee" => $_POST["application_fee"] ?? 0,
        ":intake_year" => $_POST["intake_year"] ?? "",
        ":admission_deadline" => !empty($_POST["admission_deadline"]) ? $_POST["admission_deadline"] : null,
        ":auto_student_id" => (int)($_POST["auto_student_id"] ?? 1),
        ":student_id_prefix" => $_POST["student_id_prefix"] ?? "GIU",
        ":theme_mode" => $_POST["theme_mode"] ?? "light",
        ":primary_color" => $_POST["primary_color"] ?? "#065F46",
        ":secondary_color" => $_POST["secondary_color"] ?? "#0CACEF",
        ":announcement_enabled" => (int)($_POST["announcement_enabled"] ?? 0),
        ":announcement_text" => $_POST["announcement_text"] ?? "",
        ":smtp_host" => $_POST["smtp_host"] ?? "",
        ":smtp_port" => $_POST["smtp_port"] ?? "",
        ":smtp_username" => $_POST["smtp_username"] ?? "",
        ":smtp_password" => $_POST["smtp_password"] ?? "",
        ":analytics_enabled" => (int)($_POST["analytics_enabled"] ?? 1),
        ":backup_frequency" => $_POST["backup_frequency"] ?? "daily",
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Settings updated successfully"
    ]);
} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage(),
        "file" => basename($e->getFile()),
        "line" => $e->getLine()
    ]);
}