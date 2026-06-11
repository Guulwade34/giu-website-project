<?php

session_start();

require_once "../includes/cors.php";
require_once "../includes/response.php";

session_destroy();

success([], "Logged out");