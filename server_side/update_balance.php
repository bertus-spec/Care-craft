<?php
// Update user balance endpoint
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Configure session for XAMPP
ini_set('session.save_path', 'C:/xampp/tmp');
ini_set('session.gc_probability', 1);
ini_set('session.gc_divisor', 100);
ini_set('session.gc_maxlifetime', 3600);

session_start();

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Not logged in']);
    exit;
}

require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);

if (!$input || !isset($input['action']) || !isset($input['amount'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Action and amount are required']);
    exit;
}

$action = $input['action']; // 'add' or 'subtract'
$amount = floatval($input['amount']);

if ($amount <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Amount must be positive']);
    exit;
}

$userId = $_SESSION['user_id'];

try {
    // Get current balance
    $stmt = $pdo->prepare("SELECT balance FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'User not found']);
        exit;
    }

    $currentBalance = floatval($user['balance']);
    $newBalance = $currentBalance;

    if ($action === 'add') {
        $newBalance = $currentBalance + $amount;
    } elseif ($action === 'subtract') {
        if ($currentBalance < $amount) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Insufficient balance']);
            exit;
        }
        $newBalance = $currentBalance - $amount;
    } else {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
        exit;
    }

    // Update balance in database
    $stmt = $pdo->prepare("UPDATE users SET balance = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
    $stmt->execute([$newBalance, $userId]);

    // Update session
    $_SESSION['user_balance'] = $newBalance;

    echo json_encode([
        'success' => true,
        'message' => 'Balance updated successfully',
        'new_balance' => $newBalance
    ]);

} catch (PDOException $e) {
    error_log('Balance update error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error occurred']);
}
?>
