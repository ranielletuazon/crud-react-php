<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Guard — only run if it's actually a POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["error" => "Method not allowed"]);
    exit();
}

$hostname = "localhost";
$username = "root";
$password = "";
$database = "crud-php";

$conn = mysqli_connect($hostname, $username, $password, $database);

if (!$conn) {
    echo json_encode(["error" => "Connection failed: " . mysqli_connect_error()]);
    exit();
}

$user_id = $_POST['user_id'];
$name    = $_POST['name'];
$email   = $_POST['email'];
$status  = $_POST['status'];
$date    = $_POST['date'];

$sql = "UPDATE userdata SET name='$name', email='$email', status='$status', date='$date' WHERE user_id='$user_id'";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["success" => true, "message" => "User updated successfully"]);
} else {
    echo json_encode(["error" => "Failed: " . mysqli_error($conn)]);
}

mysqli_close($conn);
