<?php
// Check if user is logged in and return session data
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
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
    echo json_encode([
        'success' => false,
        'message' => 'Not logged in',
        'logged_in' => false
    ]);
    exit;
}

// Optional: Check session timeout (e.g., 24 hours)
$session_timeout = 24 * 60 * 60; // 24 hours in seconds
if (isset($_SESSION['login_time']) && (time() - $_SESSION['login_time']) > $session_timeout) {
    // Session expired, destroy it
    session_destroy();
    echo json_encode([
        'success' => false,
        'message' => 'Session expired',
        'logged_in' => false
    ]);
    exit;
}

$userData = [
    'id' => $_SESSION['user_id'],
    'name' => $_SESSION['user_name'],
    'email' => $_SESSION['user_email'],
    'phone' => $_SESSION['user_phone'] ?? null,
    'balance' => $_SESSION['user_balance'] ?? 0
];

echo json_encode([
    'success' => true,
    'message' => 'User is logged in',
    'logged_in' => true,
    'user' => $userData
]);
?>
