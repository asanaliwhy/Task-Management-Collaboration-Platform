<?php
require_once 'config.php';

$user = getAuthUser();
if (!$user) {
    http_response_code(401);
    exit;
}

$stats = [];

$stmt = $pdo->query("SELECT status, COUNT(*) as count FROM tasks GROUP BY status");
$stats['tasks_by_status'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

$stmt = $pdo->query("SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority");
$stats['tasks_by_priority'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

$stmt = $pdo->query("SELECT COUNT(*) FROM tasks");
$stats['total_tasks'] = $stmt->fetchColumn();

$stmt = $pdo->query("SELECT COUNT(*) FROM users");
$stats['total_users'] = $stmt->fetchColumn();

echo json_encode($stats);
?>