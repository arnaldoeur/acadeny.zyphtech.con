<?php
declare(strict_types=1);

require __DIR__ . '/salvar-visitante.php';

header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

$payload = [];
if (!empty($_FILES['fila']['tmp_name'])) {
    $decoded = json_decode((string) file_get_contents($_FILES['fila']['tmp_name']), true);
    $payload = is_array($decoded) ? $decoded : [];
} else {
    $decoded = json_decode((string) file_get_contents('php://input'), true);
    $payload = is_array($decoded) ? $decoded : [];
}

$items = [];
if (isset($payload['fila']) && is_array($payload['fila'])) {
    $items = $payload['fila'];
} elseif (array_is_list($payload)) {
    $items = $payload;
}

$ok = 0;
$fail = [];
foreach ($items as $index => $item) {
    if (!is_array($item)) {
        $fail[] = ['index' => $index, 'error' => 'item inválido'];
        continue;
    }
    $body = ['client_uuid' => $item['client_uuid'] ?? null];
    $dados = is_array($item['dados'] ?? null) ? $item['dados'] : $item;
    $body = array_merge($body, $dados);
    if (!isset($body['visitor']) || !is_array($body['visitor'])) {
        $fail[] = ['index' => $index, 'error' => 'sem visitor (visita anónima — ignorada)'];
        continue;
    }
    try {
        stand_hotfix_save($body);
        $ok++;
    } catch (Throwable $e) {
        $fail[] = ['index' => $index, 'error' => $e->getMessage()];
    }
}

http_response_code(200);
echo json_encode(['ok' => true, 'gravados' => $ok, 'falhas' => $fail]);
