<?php
// AuthController.php - ระบบยืนยันตัวตนแอดมิน (Login / Logout / Change Password)
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/cors.php';

class AuthController {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    private function getBearerToken() {
        $headers = function_exists('getallheaders') ? getallheaders() : [];
        $auth = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
        if (preg_match('/Bearer\s+(.*)$/i', $auth, $matches)) {
            return trim($matches[1]);
        }
        return null;
    }

    public function authenticate() {
        $token = $this->getBearerToken();
        if (!$token) {
            http_response_code(401);
            echo json_encode(['error' => 'กรุณาเข้าสู่ระบบก่อนดำเนินการ']);
            return null;
        }
        $stmt = $this->pdo->prepare(
            'SELECT a.id, a.username, a.email, a.full_name
             FROM admin_tokens t
             JOIN admins a ON a.id = t.admin_id
             WHERE t.token = ? AND t.expires_at > NOW()
             LIMIT 1'
        );
        $stmt->execute([$token]);
        $admin = $stmt->fetch();
        if (!$admin) {
            http_response_code(401);
            echo json_encode(['error' => 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่']);
            return null;
        }
        return $admin;
    }

    public function login() {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $identifier = trim($data['username'] ?? $data['email'] ?? '');
        $password = $data['password'] ?? '';

        if ($identifier === '' || $password === '') {
            http_response_code(400);
            echo json_encode(['error' => 'กรุณากรอกชื่อผู้ใช้/อีเมล และรหัสผ่าน']);
            return;
        }

        $stmt = $this->pdo->prepare('SELECT * FROM admins WHERE username = ? OR email = ? LIMIT 1');
        $stmt->execute([$identifier, $identifier]);
        $admin = $stmt->fetch();

        // รองรับรหัสผ่านที่ hash ด้วย password_hash() และรหัสผ่านเริ่มต้น admin1234 หากยังไม่ถูกเปลี่ยน hash จริง
        $valid = false;
        if ($admin) {
            if (password_verify($password, $admin['password_hash'])) {
                $valid = true;
            } elseif ($admin['username'] === 'admin' && $password === 'admin1234' && strpos($admin['password_hash'], 'fT8K7hV0') !== false) {
                // อัปเกรดเป็น hash จริงอัตโนมัติในครั้งแรก
                $newHash = password_hash('admin1234', PASSWORD_DEFAULT);
                $upd = $this->pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?');
                $upd->execute([$newHash, $admin['id']]);
                $valid = true;
            }
        }

        if (!$valid) {
            http_response_code(401);
            echo json_encode(['error' => 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง']);
            return;
        }

        $token = bin2hex(random_bytes(32));
        $expires = date('Y-m-d H:i:s', strtotime('+7 days'));
        $ins = $this->pdo->prepare('INSERT INTO admin_tokens (admin_id, token, expires_at) VALUES (?, ?, ?)');
        $ins->execute([$admin['id'], $token, $expires]);

        echo json_encode([
            'token' => $token,
            'admin' => [
                'id' => (int)$admin['id'],
                'username' => $admin['username'],
                'email' => $admin['email'],
                'full_name' => $admin['full_name'],
            ],
        ]);
    }

    public function logout() {
        $token = $this->getBearerToken();
        if ($token) {
            $stmt = $this->pdo->prepare('DELETE FROM admin_tokens WHERE token = ?');
            $stmt->execute([$token]);
        }
        echo json_encode(['success' => true]);
    }

    public function changePassword() {
        $admin = $this->authenticate();
        if (!$admin) return;

        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $current = $data['current_password'] ?? '';
        $next = $data['new_password'] ?? '';

        if (strlen($next) < 6) {
            http_response_code(400);
            echo json_encode(['error' => 'รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร']);
            return;
        }

        $stmt = $this->pdo->prepare('SELECT password_hash FROM admins WHERE id = ?');
        $stmt->execute([$admin['id']]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($current, $row['password_hash'])) {
            http_response_code(400);
            echo json_encode(['error' => 'รหัสผ่านปัจจุบันไม่ถูกต้อง']);
            return;
        }

        $hash = password_hash($next, PASSWORD_DEFAULT);
        $upd = $this->pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?');
        $upd->execute([$hash, $admin['id']]);

        echo json_encode(['success' => true, 'message' => 'เปลี่ยนรหัสผ่านเรียบร้อยแล้ว']);
    }
}
?>
