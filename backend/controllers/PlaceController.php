<?php
// PlaceController.php - จัดการข้อมูลแหล่งท่องเที่ยวและจุดเช็กอิน
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/cors.php';

class PlaceController {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    public function index() {
        $sql = 'SELECT * FROM places WHERE 1=1';
        $params = [];

        if (!empty($_GET['tambon']) && $_GET['tambon'] !== 'all') {
            $sql .= ' AND tambon_id = ?';
            $params[] = $_GET['tambon'];
        }
        if (!empty($_GET['search'])) {
            $sql .= ' AND (name LIKE ? OR description LIKE ?)';
            $q = '%' . $_GET['search'] . '%';
            $params[] = $q;
            $params[] = $q;
        }

        $sql .= ' ORDER BY COALESCE(spot_number, id) ASC, id ASC';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        echo json_encode($stmt->fetchAll());
    }

    public function show($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM places WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) {
            http_response_code(404);
            echo json_encode(['error' => 'ไม่พบจุดเช็กอิน']);
            return;
        }
        echo json_encode($row);
    }

    public function create() {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['name']) || empty($data['tambon_id'])) {
            http_response_code(400);
            echo json_encode(['error' => 'กรุณาระบุชื่อสถานที่และตำบล']);
            return;
        }

        $stmt = $this->pdo->prepare(
            'INSERT INTO places (spot_number, tambon_id, name, description, x, y, image, youtube_url, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            isset($data['spot_number']) ? (int)$data['spot_number'] : null,
            $data['tambon_id'],
            $data['name'],
            $data['description'] ?? '',
            (float)($data['x'] ?? 50),
            (float)($data['y'] ?? 50),
            $data['image'] ?? '',
            $data['youtube_url'] ?? '',
            isset($data['is_active']) ? (int)(bool)$data['is_active'] : 1,
        ]);

        $this->show($this->pdo->lastInsertId());
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $stmt = $this->pdo->prepare(
            'UPDATE places
             SET spot_number = COALESCE(?, spot_number),
                 tambon_id = COALESCE(?, tambon_id),
                 name = COALESCE(?, name),
                 description = COALESCE(?, description),
                 x = COALESCE(?, x),
                 y = COALESCE(?, y),
                 image = COALESCE(?, image),
                 youtube_url = COALESCE(?, youtube_url),
                 is_active = COALESCE(?, is_active)
             WHERE id = ?'
        );
        $stmt->execute([
            isset($data['spot_number']) ? (int)$data['spot_number'] : null,
            $data['tambon_id'] ?? null,
            $data['name'] ?? null,
            $data['description'] ?? null,
            isset($data['x']) ? (float)$data['x'] : null,
            isset($data['y']) ? (float)$data['y'] : null,
            $data['image'] ?? null,
            $data['youtube_url'] ?? null,
            isset($data['is_active']) ? (int)(bool)$data['is_active'] : null,
            $id,
        ]);

        $this->show($id);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare('DELETE FROM places WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode(['deleted' => $stmt->rowCount()]);
    }
}
?>
