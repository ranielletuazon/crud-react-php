<?php

echo ("I am here");
$hostname = "localhost";
$username = "root";
$password = "";
$database = "crud-php";

$conn = mysqli_connect($hostname, $username, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
