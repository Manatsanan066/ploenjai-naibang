<?php
// ProductController.php - จัดการข้อมูลผลิตภัณฑ์ชุมชน (ของฝากในบาง)
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/cors.php';

class ProductController {
    private $pdo;

    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    public function index() {
        $sql = 'SELECT * FROM products WHERE 1=1';
        $params = [];

        if (!empty($_GET['tambon']) && $_GET['tambon'] !== 'all') {
            $sql .= ' AND tambon_id = ?';
            $params[] = $_GET['tambon'];
        }
        if (!empty($_GET['category']) && $_GET['category'] !== 'ทั้งหมด') {
            $sql .= ' AND category = ?';
            $params[] = $_GET['category'];
        }
        if (isset($_GET['visible_only']) && $_GET['visible_only'] === '1') {
            $sql .= ' AND is_visible = 1';
        }
        if (!empty($_GET['search'])) {
            $sql .= ' AND (name LIKE ? OR name_en LIKE ? OR description LIKE ?)';
            $q = '%' . $_GET['search'] . '%';
            $params[] = $q;
            $params[] = $q;
            $params[] = $q;
        }

        $sql .= ' ORDER BY id ASC';
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        echo json_encode($stmt->fetchAll());
    }

    public function show($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM products WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        if (!$row) {
            http_response_code(404);
            echo json_encode(['error' => 'ไม่พบสินค้า']);
            return;
        }
        echo json_encode($row);
    }

    public function create() {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        if (empty($data['name'])) {
            http_response_code(400);
            echo json_encode(['error' => 'กรุณาระบุชื่อสินค้า']);
            return;
        }

        $id = !empty($data['id']) ? $data['id'] : 'pd-' . substr(uniqid(), -4);
        $sku = !empty($data['sku']) ? $data['sku'] : strtoupper('NB-' . $id);

        $stmt = $this->pdo->prepare(
            'INSERT INTO products (id, sku, name, name_en, category, tambon_id, price, weight, description, image, shop_url, stock, is_visible)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $id,
            $sku,
            $data['name'],
            $data['name_en'] ?? '',
            $data['category'] ?? 'ผลิตภัณฑ์ชุมชน',
            $data['tambon_id'] ?? 'all',
            (float)($data['price'] ?? 0),
            $data['weight'] ?? '',
            $data['description'] ?? '',
            $data['image'] ?? '',
            $data['shop_url'] ?? 'https://shopee.co.th',
            (int)($data['stock'] ?? 0),
            isset($data['is_visible']) ? (int)(bool)$data['is_visible'] : 1,
        ]);

        $this->show($id);
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true) ?? [];
        $stmt = $this->pdo->prepare(
            'UPDATE products
             SET name = COALESCE(?, name),
                 name_en = COALESCE(?, name_en),
                 category = COALESCE(?, category),
                 tambon_id = COALESCE(?, tambon_id),
                 price = COALESCE(?, price),
                 weight = COALESCE(?, weight),
                 description = COALESCE(?, description),
                 image = COALESCE(?, image),
                 shop_url = COALESCE(?, shop_url),
                 stock = COALESCE(?, stock),
                 is_visible = COALESCE(?, is_visible)
             WHERE id = ?'
        );
        $stmt->execute([
            $data['name'] ?? null,
            $data['name_en'] ?? null,
            $data['category'] ?? null,
            $data['tambon_id'] ?? null,
            isset($data['price']) ? (float)$data['price'] : null,
            $data['weight'] ?? null,
            $data['description'] ?? null,
            $data['image'] ?? null,
            $data['shop_url'] ?? null,
            isset($data['stock']) ? (int)$data['stock'] : null,
            isset($data['is_visible']) ? (int)(bool)$data['is_visible'] : null,
            $id,
        ]);

        $this->show($id);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare('DELETE FROM products WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode(['deleted' => $stmt->rowCount()]);
    }
}
?>
