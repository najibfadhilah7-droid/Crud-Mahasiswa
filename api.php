<?php
session_start(); // [cite: 246]
header('Content-Type: application/json'); // [cite: 247]

if (!isset($_SESSION['login'])) { // [cite: 249]
    echo json_encode(['status' => 'error', 'message' => 'Akses ilegal terdeteksi. Silakan login.']); // [cite: 250, 251]
    exit; // [cite: 253]
}

include 'koneksi.php'; // [cite: 254]
$action = $_GET['action'] ?? ''; // [cite: 255]

// === READ ===
if ($action == 'list') { // [cite: 258]
    $query = mysqli_query($conn, "SELECT * FROM mahasiswa ORDER BY id DESC"); // [cite: 261]
    $data = [];
    while ($row = mysqli_fetch_assoc($query)) { // [cite: 262]
        $data[] = $row; // [cite: 263]
    }
    echo json_encode($data); // [cite: 265]
    exit; // [cite: 267]
}

// === GET SINGLE ===
if ($action == 'get_single') { // [cite: 272]
    $id = intval($_GET['id']); // [cite: 273]
    $query = mysqli_query($conn, "SELECT * FROM mahasiswa WHERE id = $id"); // 
    $data = mysqli_fetch_assoc($query); // [cite: 277]
    echo json_encode($data); // [cite: 278]
    exit; // [cite: 280]
}

// === CREATE & UPDATE ===
if ($action == 'save') { // [cite: 286]
    $id = $_POST['id'] ?? ''; // [cite: 288]
    $nim = mysqli_real_escape_string($conn, $_POST['nim']); // [cite: 289]
    $nama = mysqli_real_escape_string($conn, $_POST['nama']); // [cite: 290]
    $jurusan = mysqli_real_escape_string($conn, $_POST['jurusan']); // [cite: 290]
    $email = mysqli_real_escape_string($conn, $_POST['email']); // [cite: 290]

    if (empty($id)) { // [cite: 291]
        $sql = "INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES ('$nim', '$nama', '$jurusan', '$email')"; // [cite: 293, 294]
    } else { // [cite: 295]
        $sql = "UPDATE mahasiswa SET nim='$nim', nama='$nama', jurusan='$jurusan', email='$email' WHERE id=$id"; // [cite: 297, 298]
    }

    if (mysqli_query($conn, $sql)) { // [cite: 301]
        echo json_encode(['status' => 'success']); // [cite: 302]
    } else { // [cite: 303]
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]); // [cite: 304]
    }
    exit; // [cite: 305]
}

// === DELETE ===
if ($action == 'delete') { // [cite: 310]
    $id = intval($_POST['id']); // [cite: 315]
    $sql = "DELETE FROM mahasiswa WHERE id = $id"; // [cite: 316]
    if (mysqli_query($conn, $sql)) { // [cite: 317]
        echo json_encode(['status' => 'success']); // [cite: 318]
    } else { // [cite: 319]
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]); // [cite: 321]
    }
    exit; // [cite: 322]
}
?>