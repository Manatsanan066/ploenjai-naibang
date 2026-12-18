<?php
// UploadController.php - อัปโหลดรูปภาพไปยังโฟลเดอร์ backend/uploads/
require_once __DIR__ . '/../config/cors.php';

class UploadController {
    public function upload() {
        if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
            http_response_code(400);
            echo json_encode(['error' => 'ไม่พบไฟล์รูปภาพที่อัปโหลด']);
            return;
        }

        $file = $_FILES['file'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        $allowed = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

        if (!in_array($ext, $allowed, true)) {
            http_response_code(400);
            echo json_encode(['error' => 'รองรับเฉพาะไฟล์รูปภาพ (.jpg, .png, .webp, .gif)']);
            return;
        }

        $uploadDir = __DIR__ . '/../uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $filename = date('Ymd_His_') . bin2hex(random_bytes(4)) . '.' . $ext;
        $target = $uploadDir . $filename;

        if (!move_uploaded_file($file['tmp_name'], $target)) {
            http_response_code(500);
            echo json_encode(['error' => 'ไม่สามารถบันทึกไฟล์ได้']);
            return;
        }

        echo json_encode([
            'url' => '/uploads/' . $filename,
            'filename' => $filename,
        ]);
    }
}
?>
