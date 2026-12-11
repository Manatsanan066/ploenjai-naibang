<?php
// PlaceController.php - Handles tourism place CRUD operations
require_once __DIR__.'/../config/database.php';
require_once __DIR__.'/../config/cors.php';

class PlaceController {
    private $pdo;
    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    public function index() {
        $stmt = $this->pdo->query('SELECT * FROM places');
        echo json_encode($stmt->fetchAll());
    }

    public function show($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM places WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode($stmt->fetch());
    }

    public function create() {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $this->pdo->prepare('INSERT INTO places (name, description, image) VALUES (?, ?, ?)');
        $stmt->execute([$data['name'], $data['description'], $data['image']]);
        echo json_encode(['id' => $this->pdo->lastInsertId()]);
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $this->pdo->prepare('UPDATE places SET name = ?, description = ?, image = ? WHERE id = ?');
        $stmt->execute([$data['name'], $data['description'], $data['image'], $id]);
        echo json_encode(['updated' => $stmt->rowCount()]);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare('DELETE FROM places WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode(['deleted' => $stmt->rowCount()]);
    }
}
?>