<?php

function successResponse($message, $data = null) {
    echo json_encode([
        "success" => true,
        "message" => $message,
        "data" => $data
    ]);
    exit;
}

function errorResponse($message, $code = 400, $error = null) {
    http_response_code($code);

    echo json_encode([
        "success" => false,
        "message" => $message,
        "error" => $error
    ]);
    exit;
}