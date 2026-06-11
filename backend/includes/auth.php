<?php

session_start();

require_once "response.php";

if (!isset($_SESSION['admin_id'])) {
    error("Unauthorized");
}