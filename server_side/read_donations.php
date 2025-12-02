<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'db.php';

try {
    $stmt = $pdo->query("SELECT * FROM donations ORDER BY id DESC");
    $donations = $stmt->fetchAll();

    echo json_encode([
        'success' => true,
        'data' => $donations
    ]);
} catch (PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
?>
