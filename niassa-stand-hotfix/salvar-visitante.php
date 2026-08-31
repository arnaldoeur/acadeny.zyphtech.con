<?php
/**
 * Hotfix for Niassa Stand: persist complete visitor registrations.
 *
 * Production /stand/interacoes returns HTTP 500 whenever the nested
 * `visitor` object is valid, so names/emails never reach the database.
 * Upload this file to the Laravel public/ (or public_html) folder as
 * salvar-visitante.php so the patched kiosk JS can save via this endpoint.
 */

declare(strict_types=1);

if (stand_hotfix_is_entrypoint(__FILE__)) {
    header('Content-Type: application/json; charset=utf-8');
    header('X-Stand-Hotfix: 1');

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }

    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        http_response_code(405);
        echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
        exit;
    }

    $raw = file_get_contents('php://input') ?: '';
    $payload = json_decode($raw, true);
    if (!is_array($payload)) {
        $payload = $_POST;
    }

    try {
        $result = stand_hotfix_save($payload);
        http_response_code(201);
        echo json_encode($result);
    } catch (StandHotfixValidation $e) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'message' => $e->getMessage(), 'errors' => $e->errors]);
    } catch (Throwable $e) {
        http_response_code(500);
        $safe = stand_hotfix_log($e);
        echo json_encode([
            'ok' => false,
            'message' => 'Falha ao gravar visitante',
            'hint' => $safe,
        ]);
    }
    exit;
}

function stand_hotfix_is_entrypoint(string $file): bool
{
    $script = $_SERVER['SCRIPT_FILENAME'] ?? '';
    if ($script === '') {
        return false;
    }
    $a = realpath($file);
    $b = realpath($script);
    return $a !== false && $b !== false && $a === $b;
}

final class StandHotfixValidation extends RuntimeException
{
    /** @var array<string, array<int, string>> */
    public array $errors;

    /** @param array<string, array<int, string>> $errors */
    public function __construct(array $errors)
    {
        $this->errors = $errors;
        $first = reset($errors);
        parent::__construct(is_array($first) ? (string) $first[0] : 'Dados inválidos');
    }
}

/** @param array<string, mixed> $payload */
function stand_hotfix_save(array $payload): array
{
    $visitorIn = $payload['visitor'] ?? null;
    if (!is_array($visitorIn)) {
        throw new StandHotfixValidation([
            'visitor' => ['O objecto visitor é obrigatório.'],
        ]);
    }

    $genero = stand_hotfix_str($payload['genero'] ?? null);
    if (!in_array($genero, ['masculino', 'feminino'], true)) {
        throw new StandHotfixValidation([
            'genero' => ['O valor seleccionado em género é inválido.'],
        ]);
    }

    $nomeInst = stand_hotfix_str($visitorIn['nome_instituicao'] ?? null);
    $nomeRep = stand_hotfix_str($visitorIn['nome_representante'] ?? null);
    $contacto = stand_hotfix_str($visitorIn['contacto'] ?? null);
    $email = stand_hotfix_str($visitorIn['email'] ?? null);
    $nacionalidade = strtoupper(stand_hotfix_str($visitorIn['nacionalidade'] ?? 'MZ') ?: 'MZ');
    $categoryId = stand_hotfix_int($visitorIn['category_id'] ?? $payload['category_id'] ?? null);
    $clientUuid = stand_hotfix_str($payload['client_uuid'] ?? null);
    $device = stand_hotfix_str($payload['device'] ?? null);

    $errors = [];
    if ($nomeInst === '') {
        $errors['visitor.nome_instituicao'] = ['O campo nome da instituição é obrigatório.'];
    }
    if ($nomeRep === '') {
        $errors['visitor.nome_representante'] = ['O campo nome do representante é obrigatório.'];
    }
    if ($contacto === '') {
        $errors['visitor.contacto'] = ['O campo contacto é obrigatório.'];
    }
    if ($categoryId === null) {
        $errors['category_id'] = ['O campo categoria é obrigatório.'];
    }
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['visitor.email'] = ['O campo e-mail deve ser um endereço de e-mail válido.'];
    }
    if ($errors !== []) {
        throw new StandHotfixValidation($errors);
    }

    $visitorRow = [
        'nome_instituicao' => $nomeInst,
        'nome_representante' => $nomeRep,
        'email' => $email === '' ? null : $email,
        'contacto' => $contacto,
        'nacionalidade' => substr($nacionalidade, 0, 8),
        'category_id' => $categoryId,
    ];

    $pdo = stand_hotfix_pdo();
    $pdo->beginTransaction();

    try {
        $visitorId = stand_hotfix_insert_visitor($pdo, $visitorRow);
        $interactionId = stand_hotfix_insert_interaction($pdo, [
            'client_uuid' => $clientUuid !== '' ? $clientUuid : stand_hotfix_uuid(),
            'genero' => $genero,
            'category_id' => $categoryId,
            'visitor_id' => $visitorId,
            'device' => $device !== '' ? $device : 'hotfix',
        ]);
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $e;
    }

    return [
        'ok' => true,
        'duplicado' => false,
        'hotfix' => true,
        'visitor_id' => $visitorId,
        'interaction_id' => $interactionId,
        'numero' => null,
        'numero_formatado' => null,
    ];
}

function stand_hotfix_str(mixed $value): string
{
    if ($value === null) {
        return '';
    }
    return trim((string) $value);
}

function stand_hotfix_int(mixed $value): ?int
{
    if ($value === null || $value === '') {
        return null;
    }
    if (is_numeric($value)) {
        return (int) $value;
    }
    return null;
}

function stand_hotfix_uuid(): string
{
    $data = random_bytes(16);
    $data[6] = chr((ord($data[6]) & 0x0f) | 0x40);
    $data[8] = chr((ord($data[8]) & 0x3f) | 0x80);
    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}

function stand_hotfix_pdo(): PDO
{
    $envPath = getenv('STAND_HOTFIX_ENV');
    $sqlite = getenv('STAND_HOTFIX_SQLITE');

    if (is_string($sqlite) && $sqlite !== '') {
        $pdo = new PDO('sqlite:' . $sqlite, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]);
        stand_hotfix_ensure_sqlite($pdo);
        return $pdo;
    }

    $root = stand_hotfix_laravel_root();
    if ($envPath === false || $envPath === '') {
        $envPath = $root !== null ? $root . DIRECTORY_SEPARATOR . '.env' : null;
    }

    $env = is_string($envPath) && is_readable($envPath)
        ? stand_hotfix_parse_env($envPath)
        : [];

    $connection = $env['DB_CONNECTION'] ?? 'mysql';
    if ($connection === 'sqlite') {
        $db = $env['DB_DATABASE'] ?? 'database/database.sqlite';
        if ($root !== null && !str_starts_with($db, '/')) {
            $db = $root . DIRECTORY_SEPARATOR . $db;
        }
        $pdo = new PDO('sqlite:' . $db, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        ]);
        return $pdo;
    }

    $host = $env['DB_HOST'] ?? '127.0.0.1';
    $port = $env['DB_PORT'] ?? '3306';
    $name = $env['DB_DATABASE'] ?? '';
    $user = $env['DB_USERNAME'] ?? '';
    $pass = $env['DB_PASSWORD'] ?? '';
    $charset = $env['DB_CHARSET'] ?? 'utf8mb4';

    if ($name === '') {
        throw new RuntimeException('DB_DATABASE em falta no .env');
    }

    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=%s', $host, $port, $name, $charset);
    return new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
}

function stand_hotfix_laravel_root(): ?string
{
    $candidates = [
        dirname(__DIR__),
        dirname(__DIR__, 2),
        __DIR__,
        dirname(__DIR__) . '/private',
        dirname(__DIR__, 2) . '/laravel',
    ];
    foreach ($candidates as $dir) {
        if (is_readable($dir . '/.env') || is_readable($dir . '/artisan')) {
            return $dir;
        }
    }
    return null;
}

/** @return array<string, string> */
function stand_hotfix_parse_env(string $path): array
{
    $out = [];
    $lines = file($path, FILE_IGNORE_NEW_LINES) ?: [];
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        if (!str_contains($line, '=')) {
            continue;
        }
        [$key, $value] = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);
        if ((str_starts_with($value, '"') && str_ends_with($value, '"'))
            || (str_starts_with($value, "'") && str_ends_with($value, "'"))) {
            $value = substr($value, 1, -1);
        }
        $out[$key] = $value;
    }
    return $out;
}

function stand_hotfix_ensure_sqlite(PDO $pdo): void
{
    $pdo->exec('CREATE TABLE IF NOT EXISTS visitors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome_instituicao TEXT NOT NULL,
        nome_representante TEXT NOT NULL,
        email TEXT NULL,
        contacto TEXT NOT NULL,
        nacionalidade TEXT NOT NULL DEFAULT "MZ",
        category_id INTEGER NULL,
        created_at TEXT NULL,
        updated_at TEXT NULL
    )');
    $pdo->exec('CREATE TABLE IF NOT EXISTS interactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        client_uuid TEXT NULL,
        genero TEXT NULL,
        category_id INTEGER NULL,
        visitor_id INTEGER NULL,
        device TEXT NULL,
        created_at TEXT NULL,
        updated_at TEXT NULL
    )');
}

/** @param array<string, mixed> $row */
function stand_hotfix_insert_visitor(PDO $pdo, array $row): int
{
    $table = stand_hotfix_pick_table($pdo, ['visitors', 'visitantes', 'stand_visitors']);
    $columns = stand_hotfix_columns($pdo, $table);
    $now = stand_hotfix_now($pdo);
    $map = stand_hotfix_map_visitor_columns($columns, $row, $now);
    return stand_hotfix_insert($pdo, $table, $map);
}

/** @param array<string, mixed> $row */
function stand_hotfix_insert_interaction(PDO $pdo, array $row): int
{
    $table = stand_hotfix_pick_table($pdo, ['interactions', 'interacoes', 'stand_interactions', 'visits', 'visitas']);
    $columns = stand_hotfix_columns($pdo, $table);
    $now = stand_hotfix_now($pdo);
    $map = stand_hotfix_map_interaction_columns($columns, $row, $now);
    return stand_hotfix_insert($pdo, $table, $map);
}

/** @param list<string> $names */
function stand_hotfix_pick_table(PDO $pdo, array $names): string
{
    $existing = stand_hotfix_tables($pdo);
    foreach ($names as $name) {
        if (in_array($name, $existing, true)) {
            return $name;
        }
    }
    foreach ($existing as $table) {
        foreach ($names as $name) {
            if (str_contains($table, rtrim($name, 's'))) {
                return $table;
            }
        }
    }
    throw new RuntimeException('Tabela de visitantes/interações não encontrada: ' . implode(',', $existing));
}

/** @return list<string> */
function stand_hotfix_tables(PDO $pdo): array
{
    $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    if ($driver === 'sqlite') {
        $stmt = $pdo->query("SELECT name FROM sqlite_master WHERE type='table'");
        return array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));
    }
    $stmt = $pdo->query('SHOW TABLES');
    return array_map('strval', $stmt->fetchAll(PDO::FETCH_COLUMN));
}

/** @return list<string> */
function stand_hotfix_columns(PDO $pdo, string $table): array
{
    $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    if ($driver === 'sqlite') {
        $stmt = $pdo->query('PRAGMA table_info(' . $table . ')');
        $cols = [];
        foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $col) {
            $cols[] = (string) $col['name'];
        }
        return $cols;
    }
    $stmt = $pdo->query('SHOW COLUMNS FROM `' . str_replace('`', '', $table) . '`');
    $cols = [];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $col) {
        $cols[] = (string) $col['Field'];
    }
    return $cols;
}

function stand_hotfix_now(PDO $pdo): string
{
    return $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite'
        ? gmdate('Y-m-d H:i:s')
        : gmdate('Y-m-d H:i:s');
}

/**
 * @param list<string> $columns
 * @param array<string, mixed> $row
 * @return array<string, mixed>
 */
function stand_hotfix_map_visitor_columns(array $columns, array $row, string $now): array
{
    $aliases = [
        'nome_instituicao' => ['nome_instituicao', 'instituicao', 'organization', 'org_name', 'institution', 'nome'],
        'nome_representante' => ['nome_representante', 'representante', 'name', 'full_name', 'nome_completo'],
        'email' => ['email', 'e_mail'],
        'contacto' => ['contacto', 'contact', 'phone', 'telefone', 'celular', 'whatsapp'],
        'nacionalidade' => ['nacionalidade', 'nationality', 'pais', 'country'],
        'category_id' => ['category_id', 'categoria_id', 'category'],
    ];
    $map = [];
    foreach ($aliases as $source => $candidates) {
        foreach ($candidates as $col) {
            if (in_array($col, $columns, true) && !array_key_exists($col, $map)) {
                $map[$col] = $row[$source];
                break;
            }
        }
    }
    if (in_array('created_at', $columns, true)) {
        $map['created_at'] = $now;
    }
    if (in_array('updated_at', $columns, true)) {
        $map['updated_at'] = $now;
    }
    if ($map === []) {
        throw new RuntimeException('Colunas de visitante não reconhecidas: ' . implode(',', $columns));
    }
    return $map;
}

/**
 * @param list<string> $columns
 * @param array<string, mixed> $row
 * @return array<string, mixed>
 */
function stand_hotfix_map_interaction_columns(array $columns, array $row, string $now): array
{
    $aliases = [
        'client_uuid' => ['client_uuid', 'uuid', 'client_id'],
        'genero' => ['genero', 'gender', 'sexo'],
        'category_id' => ['category_id', 'categoria_id'],
        'visitor_id' => ['visitor_id', 'visitante_id'],
        'device' => ['device', 'posto', 'station'],
    ];
    $map = [];
    foreach ($aliases as $source => $candidates) {
        foreach ($candidates as $col) {
            if (in_array($col, $columns, true) && !array_key_exists($col, $map)) {
                $map[$col] = $row[$source];
                break;
            }
        }
    }
    if (in_array('created_at', $columns, true)) {
        $map['created_at'] = $now;
    }
    if (in_array('updated_at', $columns, true)) {
        $map['updated_at'] = $now;
    }
    if ($map === []) {
        throw new RuntimeException('Colunas de interação não reconhecidas: ' . implode(',', $columns));
    }
    return $map;
}

/** @param array<string, mixed> $map */
function stand_hotfix_insert(PDO $pdo, string $table, array $map): int
{
    $driver = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    $cols = array_keys($map);
    if ($driver === 'sqlite') {
        $quoted = $cols;
    } else {
        $quoted = array_map(static fn (string $c): string => '`' . str_replace('`', '', $c) . '`', $cols);
    }
    $placeholders = array_map(static fn (string $c): string => ':' . $c, $cols);
    $sql = 'INSERT INTO ' . ($driver === 'sqlite' ? $table : '`' . str_replace('`', '', $table) . '`')
        . ' (' . implode(',', $quoted) . ') VALUES (' . implode(',', $placeholders) . ')';
    $stmt = $pdo->prepare($sql);
    foreach ($map as $col => $value) {
        $stmt->bindValue(':' . $col, $value);
    }
    $stmt->execute();
    return (int) $pdo->lastInsertId();
}

function stand_hotfix_log(Throwable $e): string
{
    $dir = dirname(__DIR__) . '/storage/logs';
    if (!is_dir($dir)) {
        $dir = sys_get_temp_dir();
    }
    $file = $dir . '/stand-hotfix.log';
    @file_put_contents(
        $file,
        '[' . gmdate('c') . '] ' . $e->getMessage() . "\n" . $e->getTraceAsString() . "\n\n",
        FILE_APPEND
    );
    return $e->getMessage();
}
