<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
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

    $stmt = $pdo->prepare("SELECT * FROM settings WHERE id = 1 LIMIT 1");
    $stmt->execute();

    $settings = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$settings) {
        $insert = $pdo->prepare("
            INSERT INTO settings (
                id,
                site_name,
                theme_mode,
                primary_color,
                secondary_color,
                maintenance_mode
            ) VALUES (
                1,
                'Gedo International University',
                'light',
                '#065F46',
                '#0CACEF',
                0
            )
        ");

        $insert->execute();

        $stmt = $pdo->prepare("SELECT * FROM settings WHERE id = 1 LIMIT 1");
        $stmt->execute();

        $settings = $stmt->fetch(PDO::FETCH_ASSOC);
    }

    echo json_encode([
        "success" => true,
        "data" => $settings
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