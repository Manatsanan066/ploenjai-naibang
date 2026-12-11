<?php
// AuthController.php - Simple admin authentication (placeholder)
require_once __DIR__.'/../config/database.php';
require_once __DIR__.'/../config/cors.php';

class AuthController {
    private $pdo;
    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    // Login (POST) expects JSON {username, password}
    public function login() {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $this->pdo->prepare('SELECT * FROM admins WHERE username = ?');
        $stmt->execute([$data['username']]);
        $admin = $stmt->fetch();
        if ($admin && password_verify($data['password'], $admin['password_hash'])) {
            // Simple token (in real app use JWT or session)
            $token = bin2hex(random_bytes(16));
            // Store token in DB or cache (omitted)
            echo json_encode(['token' => $token]);
        } else {
            http_response_code(401);
            echo json_encode(['error' => 'Invalid credentials']);
        }
    }
}
?>