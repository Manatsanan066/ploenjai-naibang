<?php
// api.php - REST API Router for Ploenjai in Nai Bang (SRU Tourism)
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../controllers/AuthController.php';
require_once __DIR__ . '/../controllers/ProductController.php';
require_once __DIR__ . '/../controllers/PlaceController.php';
require_once __DIR__ . '/../controllers/TambonController.php';
require_once __DIR__ . '/../controllers/UploadController.php';
require_once __DIR__ . '/../controllers/EventController.php';

header('Content-Type: application/json; charset=utf-8');

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// ตัด prefix ให้เหลือ path เช่น /api/products/pd-01
$pos = strpos($uri, '/api');
$path = $pos !== false ? substr($uri, $pos) : $uri;

$auth = new AuthController($pdo);
$products = new ProductController($pdo);
$places = new PlaceController($pdo);
$tambons = new TambonController($pdo);
$uploader = new UploadController();
$events = new EventController($pdo);

// ── Authentication ──
if ($path === '/api/auth/login' && $method === 'POST') {
    $auth->login();
    exit;
}
if ($path === '/api/auth/logout' && $method === 'POST') {
    $auth->logout();
    exit;
}
if ($path === '/api/auth/change-password' && $method === 'POST') {
    $auth->changePassword();
    exit;
}

// ── Dashboard Summary ──
if ($path === '/api/dashboard' && $method === 'GET') {
    $tCount = (int)$pdo->query('SELECT COUNT(*) FROM tambons')->fetchColumn();
    $pCount = (int)$pdo->query('SELECT COUNT(*) FROM places')->fetchColumn();
    $prodCount = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
    $inStockCount = (int)$pdo->query('SELECT COUNT(*) FROM products WHERE stock > 0 AND is_visible = 1')->fetchColumn();
    echo json_encode([
        'tambons' => $tCount,
        'places' => $pCount,
        'products' => $prodCount,
        'in_stock_products' => $inStockCount,
    ]);
    exit;
}

// ── Image Upload (Protected) ──
if ($path === '/api/upload' && $method === 'POST') {
    if (!$auth->authenticate()) exit;
    $uploader->upload();
    exit;
}

// ── Products CRUD ──
if ($path === '/api/products') {
    if ($method === 'GET') { $products->index(); exit; }
    if ($method === 'POST') { if ($auth->authenticate()) $products->create(); exit; }
}
if (preg_match('#^/api/products/([^/]+)$#', $path, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'GET') { $products->show($id); exit; }
    if ($method === 'PUT' || $method === 'PATCH') { if ($auth->authenticate()) $products->update($id); exit; }
    if ($method === 'DELETE') { if ($auth->authenticate()) $products->delete($id); exit; }
}

// ── Places / Check-in Spots CRUD ──
if ($path === '/api/places') {
    if ($method === 'GET') { $places->index(); exit; }
    if ($method === 'POST') { if ($auth->authenticate()) $places->create(); exit; }
}
if (preg_match('#^/api/places/([^/]+)$#', $path, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'GET') { $places->show($id); exit; }
    if ($method === 'PUT' || $method === 'PATCH') { if ($auth->authenticate()) $places->update($id); exit; }
    if ($method === 'DELETE') { if ($auth->authenticate()) $places->delete($id); exit; }
}

// ── Tambons ──
if ($path === '/api/tambons' && $method === 'GET') {
    $tambons->index();
    exit;
}
if (preg_match('#^/api/tambons/([^/]+)$#', $path, $m)) {
    $id = urldecode($m[1]);
    if ($method === 'GET') { $tambons->show($id); exit; }
    if ($method === 'PUT' || $method === 'PATCH') { if ($auth->authenticate()) $tambons->update($id); exit; }
}

// ── Events ──
if ($path === '/api/events' && $method === 'GET') {
    $events->index();
    exit;
}

http_response_code(404);
echo json_encode(['error' => 'API Endpoint Not Found', 'path' => $path]);
?>
