<?php
require_once 'config.php';

$user = getAuthUser();
if (!$user) {
    http_response_code(401);
    echo json_encode(["message" => "Unauthorized"]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->prepare("
        SELECT t.*, u.username as assignee_name, u.avatar as assignee_avatar 
        FROM tasks t 
        LEFT JOIN users u ON t.assignee_id = u.id 
        ORDER BY t.created_at DESC
    ");
    $stmt->execute();
    $tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($tasks);
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (!isset($data->title)) {
        http_response_code(400);
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO tasks (title, description, status, priority, due_date, assignee_id, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)");

    $status = $data->status ?? 'todo';
    $priority = $data->priority ?? 'medium';
    $assignee = $data->assignee_id ?? null;

    if ($stmt->execute([$data->title, $data->description ?? '', $status, $priority, $data->due_date ?? null, $assignee, $user['user_id']])) {
        $id = $pdo->lastInsertId();
        echo json_encode(["id" => $id, "message" => "Task created"]);
    } else {
        http_response_code(503);
    }
} elseif ($method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"));
    $id = $_GET['id'] ?? null;

    if (!$id) {
        http_response_code(400);
        exit;
    }

    if (isset($data->status)) {
        $stmt = $pdo->prepare("UPDATE tasks SET status = ? WHERE id = ?");
        $stmt->execute([$data->status, $id]);
    }

    if (isset($data->assignee_id)) {
        $stmt = $pdo->prepare("UPDATE tasks SET assignee_id = ? WHERE id = ?");
        $stmt->execute([$data->assignee_id, $id]);
    }

    echo json_encode(["message" => "Task updated"]);
} elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        http_response_code(400);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM tasks WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["message" => "Task deleted"]);
}
?>