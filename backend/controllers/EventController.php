<?php
// EventController.php - Handles events and festivals CRUD operations
require_once __DIR__.'/../config/database.php';
require_once __DIR__.'/../config/cors.php';

class EventController {
    private $pdo;
    public function __construct($pdo) {
        $this->pdo = $pdo;
    }

    public function index() {
        $stmt = $this->pdo->query('SELECT * FROM events');
        echo json_encode($stmt->fetchAll());
    }

    public function show($id) {
        $stmt = $this->pdo->prepare('SELECT * FROM events WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode($stmt->fetch());
    }

    public function create() {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $this->pdo->prepare('INSERT INTO events (title, description, date, image) VALUES (?, ?, ?, ?)');
        $stmt->execute([$data['title'], $data['description'], $data['date'], $data['image']]);
        echo json_encode(['id' => $this->pdo->lastInsertId()]);
    }

    public function update($id) {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $this->pdo->prepare('UPDATE events SET title = ?, description = ?, date = ?, image = ? WHERE id = ?');
        $stmt->execute([$data['title'], $data['description'], $data['date'], $data['image'], $id]);
        echo json_encode(['updated' => $stmt->rowCount()]);
    }

    public function delete($id) {
        $stmt = $this->pdo->prepare('DELETE FROM events WHERE id = ?');
        $stmt->execute([$id]);
        echo json_encode(['deleted' => $stmt->rowCount()]);
    }
}
?>