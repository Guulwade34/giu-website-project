<?php

function success($data = [], $message = "Success")
{
    echo json_encode([
        "success" => true,
        "message" => $message,
        "data" => $data
    ]);
    exit;
}

function error($message = "Error")
{
    echo json_encode([
        "success" => false,
        "message" => $message
    ]);
    exit;
}