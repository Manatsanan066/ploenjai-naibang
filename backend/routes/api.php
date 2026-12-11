<?php
// api.php - Simple router forwarding to controllers based on URL
require_once __DIR__.'/../controllers/PlaceController.php';
require_once __DIR__.'/../controllers/EventController.php';
require_once __DIR__.'/../controllers/AuthController.php';
require_once __DIR__.'/../config/database.php';
require_once __DIR__.'/../config/cors.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

$placeCtrl = new PlaceController($pdo);
$eventCtrl = new EventController($pdo);
$authCtrl  = new AuthController($pdo);

// Basic routing (example, improve as needed)
if (preg_match('#^/api/places/?$#', $uri)) {
    if ($method === 'GET') $placeCtrl->index();
    elseif ($method === 'POST') $placeCtrl->create();
} elseif (preg_match('#^/api/places/(\d+)$#', $uri, $m)) {
    $id = $m[1];
    if ($method === 'GET') $placeCtrl->show($id);
    elseif (in_array($method, ['PUT', 'PATCH'])) $placeCtrl->update($id);
    elseif ($method === 'DELETE') $placeCtrl->delete($id);
} elseif (preg_match('#^/api/events/?$#', $uri)) {
    if ($method === 'GET') $eventCtrl->index();
    elseif ($method === 'POST') $eventCtrl->create();
} elseif (preg_match('#^/api/events/(\d+)$#', $uri, $m)) {
    $id = $m[1];
    if ($method === 'GET') $eventCtrl->show($id);
    elseif (in_array($method, ['PUT', 'PATCH'])) $eventCtrl->update($id);
    elseif ($method === 'DELETE') $eventCtrl->delete($id);
} elseif (preg_match('#^/api/auth/login$#', $uri) && $method === 'POST') {
    $authCtrl->login();
} else {
    http_response_code(404);
    echo json_encode(['error' => 'Not found']);
}
?>