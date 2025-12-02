<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'db.php';

// Check request method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

// Ensure upload directory exists
$uploadDir = __DIR__ . '/../asset/img/uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Helper function to validate file extension
function isValidImageExtension($filename) {
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    return in_array($ext, $allowedExtensions);
}

// Handle file upload
$imagePath = '';
if (isset($_FILES['productImageFile']) && $_FILES['productImageFile']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['productImageFile']['tmp_name'];
    $fileName = $_FILES['productImageFile']['name'];
    $fileSize = $_FILES['productImageFile']['size'];
    $fileType = $_FILES['productImageFile']['type'];

    if (!isValidImageExtension($fileName)) {
        echo json_encode(['success' => false, 'message' => 'Invalid image file extension. Allowed: jpg, jpeg, png, gif']);
        exit;
    }

    if ($fileSize > 5 * 1024 * 1024) { // 5MB limit
        echo json_encode(['success' => false, 'message' => 'Image file size exceeds 5MB']);
        exit;
    }

    $newFileName = uniqid('prod_', true) . '.' . strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $destPath = $uploadDir . $newFileName;

    if (!move_uploaded_file($fileTmpPath, $destPath)) {
        echo json_encode(['success' => false, 'message' => 'Error moving uploaded file']);
        exit;
    }

    $imagePath = 'asset/img/uploads/' . $newFileName;
} else {
    $imagePath = $_POST['productImage'] ?? '';
}

// Retrieve other form fields
$name = $_POST['productName'] ?? '';
$description = $_POST['productDescription'] ?? '';
$price = floatval($_POST['productPrice'] ?? 0);
$category = $_POST['productCategory'] ?? '';
$rating = floatval($_POST['productRating'] ?? 0);
$location = $_POST['productLocation'] ?? '';

if (empty($name) || empty($category)) {
    echo json_encode(['success' => false, 'message' => 'Name and category are required']);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO products (name, description, price, category, rating, image, location) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $description, $price, $category, $rating, $imagePath, $location]);

    echo json_encode(['success' => true, 'message' => 'Product created successfully']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
