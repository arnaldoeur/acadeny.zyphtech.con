<?php
declare(strict_types=1);

$sqlite = sys_get_temp_dir() . '/stand-hotfix-test.sqlite';
@unlink($sqlite);
putenv('STAND_HOTFIX_SQLITE=' . $sqlite);

require __DIR__ . '/../salvar-visitante.php';

function assert_true(bool $cond, string $msg): void
{
    if (!$cond) {
        fwrite(STDERR, "FAIL: $msg\n");
        exit(1);
    }
    fwrite(STDOUT, "ok: $msg\n");
}

$uuid = '11111111-1111-4111-8111-111111111111';
$result = stand_hotfix_save([
    'client_uuid' => $uuid,
    'genero' => 'masculino',
    'category_id' => 1,
    'device' => 'test',
    'visitor' => [
        'nome_instituicao' => 'Empresa Teste',
        'nome_representante' => 'Ana Silva',
        'email' => 'ana@example.com',
        'contacto' => '841234567',
        'nacionalidade' => 'MZ',
        'category_id' => 1,
    ],
]);

assert_true(($result['ok'] ?? false) === true, 'save returns ok');
assert_true(!empty($result['visitor_id']), 'visitor id assigned');
assert_true(!empty($result['interaction_id']), 'interaction id assigned');

$pdo = new PDO('sqlite:' . $sqlite);
$visitors = $pdo->query('SELECT * FROM visitors')->fetchAll(PDO::FETCH_ASSOC);
$interactions = $pdo->query('SELECT * FROM interactions')->fetchAll(PDO::FETCH_ASSOC);
assert_true(count($visitors) === 1, 'one visitor row');
assert_true($visitors[0]['email'] === 'ana@example.com', 'email stored');
assert_true($visitors[0]['contacto'] === '841234567', 'phone stored');
assert_true($visitors[0]['nome_representante'] === 'Ana Silva', 'name stored');
assert_true($interactions[0]['visitor_id'] == $visitors[0]['id'], 'interaction linked to visitor');
assert_true($interactions[0]['genero'] === 'masculino', 'gender stored');

$threw = false;
try {
    stand_hotfix_save(['genero' => 'masculino', 'visitor' => ['nome_instituicao' => '']]);
} catch (StandHotfixValidation $e) {
    $threw = true;
    assert_true(isset($e->errors['visitor.nome_instituicao']), 'validates institution');
}
assert_true($threw, 'invalid payload rejected');

fwrite(STDOUT, "ALL TESTS PASSED\n");
