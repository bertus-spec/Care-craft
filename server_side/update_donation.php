<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

$uploadDir = __DIR__ . '/../asset/img/uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

function isValidImageExtension($filename) {
    $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
    $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
    return in_array($ext, $allowedExtensions);
}

$imagePath = '';
if (isset($_FILES['donationImageFile']) && $_FILES['donationImageFile']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['donationImageFile']['tmp_name'];
    $fileName = $_FILES['donationImageFile']['name'];
    $fileSize = $_FILES['donationImageFile']['size'];

    if (!isValidImageExtension($fileName)) {
        echo json_encode(['success' => false, 'message' => 'Invalid image file extension. Allowed: jpg, jpeg, png, gif']);
        exit;
    }

    if ($fileSize > 5 * 1024 * 1024) {
        echo json_encode(['success' => false, 'message' => 'Image file size exceeds 5MB']);
        exit;
    }

    $newFileName = uniqid('don_', true) . '.' . strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $destPath = $uploadDir . $newFileName;

    if (!move_uploaded_file($fileTmpPath, $destPath)) {
        echo json_encode(['success' => false, 'message' => 'Error moving uploaded file']);
        exit;
    }

    $imagePath = 'asset/img/uploads/' . $newFileName;
} else {
    $imagePath = $_POST['donationImage'] ?? '';
}

$id = intval($_POST['donationId'] ?? 0);
$title = $_POST['donationTitle'] ?? '';
$description = $_POST['donationDescription'] ?? '';
$category = $_POST['donationCategory'] ?? '';
$targetAmount = floatval($_POST['donationTargetAmount'] ?? 0);
$currentAmount = floatval($_POST['donationCurrentAmount'] ?? 0);

if (!$id || empty($title) || empty($category)) {
    echo json_encode(['success' => false, 'message' => 'ID, title, and category are required']);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE donations SET title = ?, description = ?, category = ?, target_amount = ?, current_amount = ?, image = ? WHERE id = ?");
    $stmt->execute([$title, $description, $category, $targetAmount, $currentAmount, $imagePath, $id]);

    echo json_encode(['success' => true, 'message' => 'Donation project updated successfully']);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
