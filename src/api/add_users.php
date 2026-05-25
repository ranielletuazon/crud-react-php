<!-- What to put in  -->

<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$hostname = "localhost";
$username = "root";
$password = "";
$database = "crud-php";

$conn = mysqli_connect($hostname, $username, $password, $database);

if (!$conn) {
    echo json_encode(["error" => "Connection failed: " . mysqli_connect_error()]);
    exit();
}

// Get the values sent from React
$name   = $_POST['name'];
$email  = $_POST['email'];
$status = $_POST['status'];
$date   = $_POST['date'];

// Insert into the database
$sql = "INSERT INTO userdata (name, email, status, date) VALUES ('$name', '$email', '$status', '$date')";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["success" => true, "message" => "User added successfully"]);
} else {
    echo json_encode(["error" => "Failed: " . mysqli_error($conn)]);
}

mysqli_close($conn);
