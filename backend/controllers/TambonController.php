<?php
// TambonController.php - จัดการข้อมูล 7 ตำบล
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/cors.php';

class TambonController {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    public function index() {
        $stmt = $this->pdo->query('SELECT * FROM tambons ORDER BY sort_order ASC, id ASC');
        echo json_encode($stmt->fetchAll());
    }

    public function show($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM tambons WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) {
            http_response_code(404);
            echo json_encode(['error' => 'ไม่พบข้อมูลตำบล']);
            return;
        }
        echo json_encode($row);
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $stmt = $this->pdo->prepare(
            'UPDATE tambons
             SET name = COALESCE(?, name),
                 tagline = COALESCE(?, tagline),
                 history = COALESCE(?, history),
                 cover_image = COALESCE(?, cover_image),
                 youtube_playlist = COALESCE(?, youtube_playlist)
             WHERE id = ?'
        );
        $stmt->execute([
            $data['name'] ?? null,
            $data['tagline'] ?? null,
            $data['history'] ?? null,
            $data['cover_image'] ?? null,
            $data['youtube_playlist'] ?? null,
            $id,
        ]);

        $this->show($id);
    }
}
?>
