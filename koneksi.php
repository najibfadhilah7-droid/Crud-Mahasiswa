<?php
$host = "localhost"; // [cite: 35]
$user = "root"; // [cite: 36]
$pass = ""; // [cite: 37]
$db = "db_mahasiswa"; // [cite: 39]

$conn = mysqli_connect($host, $user, $pass, $db); // [cite: 40]

if (!$conn) { // [cite: 42]
    die("Koneksi ke database gagal: " . mysqli_connect_error()); // 
}
?>