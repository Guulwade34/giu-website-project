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

    $id = $_POST["id"] ?? null;

    if (!$id) {
        throw new Exception("Slider ID is required");
    }

    $stmtOld = $pdo->prepare("SELECT * FROM home_sliders WHERE id = :id LIMIT 1");
    $stmtOld->execute([":id" => $id]);
    $old = $stmtOld->fetch(PDO::FETCH_ASSOC);

    if (!$old) {
        throw new Exception("Slider not found");
    }

    $uploadDir = "../uploads/sliders/";

    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $imageName = $old["image"] ?? "";
    $videoName = $old["video"] ?? "";

    if (!empty($_FILES["image"]["name"])) {
        $ext = strtolower(pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION));
        $allowed = ["jpg", "jpeg", "png", "webp", "gif"];

        if (!in_array($ext, $allowed)) {
            throw new Exception("Invalid image file type");
        }

        $imageName = "slider_img_" . time() . "." . $ext;
        move_uploaded_file($_FILES["image"]["tmp_name"], $uploadDir . $imageName);
    }

    if (!empty($_FILES["video"]["name"])) {
        $ext = strtolower(pathinfo($_FILES["video"]["name"], PATHINFO_EXTENSION));
        $allowed = ["mp4", "webm", "ogg"];

        if (!in_array($ext, $allowed)) {
            throw new Exception("Invalid video file type");
        }

        $videoName = "slider_video_" . time() . "." . $ext;
        move_uploaded_file($_FILES["video"]["tmp_name"], $uploadDir . $videoName);
    }

    $stmt = $pdo->prepare("
        UPDATE home_sliders SET
            title = :title,
            subtitle = :subtitle,
            button_text = :button_text,
            button_link = :button_link,
            image = :image,
            video = :video,
            status = :status,
            sort_order = :sort_order
        WHERE id = :id
    ");

    $stmt->execute([
        ":id" => $id,
        ":title" => $_POST["title"] ?? "",
        ":subtitle" => $_POST["subtitle"] ?? "",
        ":button_text" => $_POST["button_text"] ?? "Learn More",
        ":button_link" => $_POST["button_link"] ?? "/",
        ":image" => $imageName,
        ":video" => $videoName,
        ":status" => $_POST["status"] ?? "active",
        ":sort_order" => (int)($_POST["sort_order"] ?? 0),
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Slider updated successfully"
    ]);
} catch (Throwable $e) {
    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}